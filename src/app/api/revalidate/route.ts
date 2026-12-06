import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const ALLOWED_TYPES = new Set(["service", "industry", "caseStudy", "post"]);

async function verifySanitySignature(
  rawBody: string,
  signatureHeader: string | null,
  secret: string
): Promise<boolean> {
  if (!signatureHeader || !secret) return false;

  // Sanity webhook header format: t=<timestamp>,v1=<base64url-hmac>
  const parts = Object.fromEntries(
    signatureHeader.split(",").map((segment) => {
      const [key, ...rest] = segment.split("=");
      return [key?.trim() ?? "", rest.join("=").trim()];
    })
  );

  const timestamp = parts["t"];
  const signature = parts["v1"];
  if (!timestamp || !signature) return false;

  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const payload = `${timestamp}.${rawBody}`;
  const macBuffer = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  const computedBase64Url = btoa(
    String.fromCharCode(...new Uint8Array(macBuffer))
  )
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

  if (computedBase64Url.length !== signature.length) return false;

  let diff = 0;
  for (let i = 0; i < computedBase64Url.length; i++) {
    diff |= computedBase64Url.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return diff === 0;
}

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json(
      { ok: false, error: "SANITY_REVALIDATE_SECRET is not configured" },
      { status: 500 }
    );
  }

  const rawBody = await request.text();
  const signatureHeader = request.headers.get("sanity-webhook-signature");

  const valid = await verifySanitySignature(rawBody, signatureHeader, secret);
  if (!valid) {
    return NextResponse.json(
      { ok: false, error: "Invalid webhook signature" },
      { status: 401 }
    );
  }

  let body: { _type?: string; slug?: { current?: string } } = {};
  try {
    body = JSON.parse(rawBody) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload" },
      { status: 400 }
    );
  }

  const docType = body._type;
  if (!docType || !ALLOWED_TYPES.has(docType)) {
    return NextResponse.json(
      { ok: true, revalidated: [] },
      { status: 200 }
    );
  }

  const tags: string[] = [docType];
  if (body.slug?.current) {
    tags.push(`${docType}:${body.slug.current}`);
  }

  for (const tag of tags) {
    revalidateTag(tag, "max");
  }

  return NextResponse.json({ ok: true, revalidated: tags }, { status: 200 });
}
