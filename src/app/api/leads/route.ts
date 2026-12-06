import { NextRequest, NextResponse } from "next/server";

interface LeadPayload {
  name?: string;
  email?: string;
  projectType?: string;
  budget?: string;
  details?: string;
  turnstileToken?: string;
}

// Lightweight per-isolate rate limiter (complemented by Cloudflare WAF rules in prod)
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

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Allow local/pre-Turnstile testing when secret is intentionally unset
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

  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const projectType = body.projectType?.trim() ?? "Android & Web";
  const budget = body.budget?.trim() ?? "Unspecified";
  const details = body.details?.trim() ?? "";

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || details.length < 10) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please provide a valid name, email, and at least 10 characters of project details.",
      },
      { status: 400 }
    );
  }

  const humanOk = await verifyTurnstile(body.turnstileToken, ip);
  if (!humanOk) {
    return NextResponse.json(
      { ok: false, error: "Turnstile verification failed." },
      { status: 403 }
    );
  }

  const leadRecord = {
    name,
    email,
    projectType,
    budget,
    details,
    receivedAt: new Date().toISOString(),
  };

  const crmWebhook = process.env.CRM_WEBHOOK_URL;
  if (crmWebhook) {
    const forward = await fetch(crmWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(leadRecord),
    });

    if (!forward.ok) {
      return NextResponse.json(
        { ok: false, error: "Unable to forward lead to CRM right now." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      message: "Project brief received. Our engineering lead will reply shortly.",
      summary: leadRecord,
    },
    { status: 201 }
  );
}
