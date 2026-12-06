import { NextRequest, NextResponse } from "next/server";
import {
  calculateEstimate,
  LeadPayloadSchema,
  type EstimateResult,
  type LeadPayload,
} from "@/lib/pricing-engine";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 5;
const ipHits = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = ipHits.get(ip);

  if (!existing || now > existing.resetAt) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  return true;
}

async function verifyTurnstile(
  token: string | undefined,
  ip: string
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return true;
  }
  if (!token) return false;

  const formData = new URLSearchParams();
  formData.set("secret", secret);
  formData.set("response", token);
  if (ip && ip !== "unknown") {
    formData.set("remoteip", ip);
  }

  const response = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    }
  );

  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

async function syncHubSpot(
  lead: LeadPayload,
  estimate: EstimateResult | null
): Promise<string> {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) return "skipped";

  const [firstName, ...rest] = lead.name.split(" ");
  const lastName = rest.join(" ") || "-";
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const contactRes = await fetch(
    "https://api.hubapi.com/crm/v3/objects/contacts",
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        properties: {
          email: lead.email,
          firstname: firstName,
          lastname: lastName,
          hs_lead_status: "NEW",
          message: `${lead.projectType} | Budget: ${lead.budgetTier} | Source: ${lead.attribution?.landingPage || "/"} | UTM: ${lead.attribution?.utm_source || "direct"}`,
        },
      }),
    }
  );

  const dealRes = await fetch("https://api.hubapi.com/crm/v3/objects/deals", {
    method: "POST",
    headers,
    body: JSON.stringify({
      properties: {
        dealname: `${lead.name} — ${lead.projectType} (${lead.budgetTier})`,
        amount: estimate ? String(estimate.minCost) : "25000",
        description: JSON.stringify({
          budgetTier: lead.budgetTier,
          attribution: lead.attribution,
          calculator: lead.calculator,
          estimateSummary: estimate
            ? `$${estimate.minCost}-$${estimate.maxCost} (${estimate.totalHours}h)`
            : null,
        }),
      },
    }),
  });

  if (!contactRes.ok && !dealRes.ok) {
    throw new Error("HubSpot sync failed");
  }
  return "sent";
}

async function syncPipedrive(
  lead: LeadPayload,
  estimate: EstimateResult | null
): Promise<string> {
  const token = process.env.PIPEDRIVE_API_TOKEN;
  if (!token) return "skipped";

  const personRes = await fetch(
    `https://api.pipedrive.com/v1/persons?api_token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: lead.name,
        email: [{ value: lead.email, primary: true }],
      }),
    }
  );
  const personJson = (await personRes.json()) as { data?: { id?: number } };

  const dealRes = await fetch(
    `https://api.pipedrive.com/v1/deals?api_token=${encodeURIComponent(token)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: `${lead.name} — ${lead.projectType} (${lead.budgetTier})`,
        value: estimate?.minCost ?? 25000,
        person_id: personJson.data?.id,
      }),
    }
  );

  if (!dealRes.ok) {
    throw new Error("Pipedrive deal creation failed");
  }
  return "sent";
}

async function forwardGenericCrm(
  lead: LeadPayload,
  estimate: EstimateResult | null
): Promise<string> {
  const crmWebhook = process.env.CRM_WEBHOOK_URL;
  if (!crmWebhook) return "skipped";

  const res = await fetch(crmWebhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...lead,
      estimate,
      receivedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`CRM webhook failed: ${res.status}`);
  return "sent";
}

async function sendSalesAlert(
  lead: LeadPayload,
  estimate: EstimateResult | null
): Promise<string> {
  const sourceGuide =
    lead.attribution?.landingPage || lead.attribution?.currentPage || "/";
  const estimateText = estimate
    ? `$${estimate.minCost.toLocaleString("en-US")}-$${estimate.maxCost.toLocaleString("en-US")} (${estimate.sprintCount} sprints)`
    : "Direct Inquiry";

  const summaryLine = [
    `New Lead: ${lead.name} (${lead.email})`,
    `Budget: ${lead.budgetTier}`,
    `Scope: ${lead.projectType} | ${estimateText}`,
    `Source Guide: ${sourceGuide}`,
    `UTM: ${lead.attribution?.utm_source || "direct"} / ${lead.attribution?.utm_campaign || "-"}`,
    lead.includeNda ? "NDA + Itemized Breakdown Requested" : "",
  ]
    .filter(Boolean)
    .join(" | ");

  const targets: Promise<Response>[] = [];

  if (process.env.SLACK_WEBHOOK_URL) {
    targets.push(
      fetch(process.env.SLACK_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: summaryLine }),
      })
    );
  }
  if (process.env.DISCORD_WEBHOOK_URL) {
    targets.push(
      fetch(process.env.DISCORD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: summaryLine }),
      })
    );
  }
  if (process.env.WHATSAPP_WEBHOOK_URL) {
    targets.push(
      fetch(process.env.WHATSAPP_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: lead.name,
          budgetTier: lead.budgetTier,
          sourceGuideUrl: sourceGuide,
          message: summaryLine,
        }),
      })
    );
  }

  if (targets.length === 0) return "skipped";
  await Promise.allSettled(targets);
  return "sent";
}

async function sendResendAutoResponder(
  lead: LeadPayload,
  estimate: EstimateResult | null
): Promise<string> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return "skipped";

  const from =
    process.env.RESEND_FROM_EMAIL || "AndroidWebDev <estimates@androidwebdev.com>";

  const rowsHtml = estimate
    ? estimate.breakdown
        .map(
          (row) =>
            `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0">${row.label}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0">${row.hours} hrs</td><td style="padding:8px;border-bottom:1px solid #e2e8f0">$${row.minCost.toLocaleString("en-US")} - $${row.maxCost.toLocaleString("en-US")}</td></tr>`
        )
        .join("")
    : "";

  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#0f172a">
      <h2>Your AndroidWebDev Architecture Estimate</h2>
      <p>Hi ${lead.name},</p>
      <p>Thanks for reaching out about <strong>${lead.projectType}</strong> (Budget Tier: <strong>${lead.budgetTier}</strong>).</p>
      ${
        estimate
          ? `<p><strong>Estimated Range:</strong> $${estimate.minCost.toLocaleString("en-US")} – $${estimate.maxCost.toLocaleString("en-US")} (${estimate.totalHours} hrs, ${estimate.sprintCount} sprints)<br/><strong>Squad:</strong> ${estimate.teamStructure}</p>
             <table style="width:100%;border-collapse:collapse;font-size:14px"><thead><tr><th align="left">Module</th><th align="left">Hours</th><th align="left">Range</th></tr></thead><tbody>${rowsHtml}</tbody></table>`
          : `<p>${lead.details}</p>`
      }
      ${lead.includeNda ? "<p>We will include our standard mutual NDA before your discovery call.</p>" : ""}
      <p style="margin-top:20px">— AndroidWebDev Engineering Team (androidwebdev.com)</p>
    </div>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [lead.email],
      subject: estimate
        ? `Your Itemized Estimate: $${estimate.minCost.toLocaleString("en-US")}–$${estimate.maxCost.toLocaleString("en-US")}`
        : "We received your AndroidWebDev project brief",
      html,
    }),
  });

  if (!res.ok) {
    throw new Error(`Resend failed: ${res.status}`);
  }
  return "sent";
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a minute and retry." },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const parsed = LeadPayloadSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          "Please verify all required lead fields.",
      },
      { status: 400 }
    );
  }

  const lead = parsed.data;
  const humanOk = await verifyTurnstile(lead.turnstileToken, ip);
  if (!humanOk) {
    return NextResponse.json(
      { ok: false, error: "Turnstile verification failed." },
      { status: 403 }
    );
  }

  const estimate = lead.calculator ? calculateEstimate(lead.calculator) : null;

  const pipelineResults = await Promise.allSettled([
    syncHubSpot(lead, estimate),
    syncPipedrive(lead, estimate),
    forwardGenericCrm(lead, estimate),
    sendSalesAlert(lead, estimate),
    sendResendAutoResponder(lead, estimate),
  ]);

  return NextResponse.json(
    {
      ok: true,
      message:
        "Estimate & brief received! Book your 15-minute discovery call below.",
      estimate,
      pipeline: pipelineResults.map((r) =>
        r.status === "fulfilled" ? r.value : "error"
      ),
    },
    { status: 201 }
  );
}
