import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  getSiteMediaConfig,
  saveSiteMediaAsset,
  saveSiteMediaConfig,
} from "@/lib/media/site-config";

const HeroPartnerSchema = z.object({
  id: z.string().trim().min(1).max(60),
  name: z.string().trim().min(1).max(80),
  logoUrl: z.string().trim().max(500).optional().default(""),
});

const MarqueeLogoSchema = z.object({
  id: z.string().trim().min(1).max(60),
  name: z.string().trim().min(1).max(80),
  subtitle: z.string().trim().max(100).optional().default(""),
  logoUrl: z.string().trim().max(500).optional().default(""),
});

const UpdateConfigSchema = z.object({
  heroVideoUrl: z.string().trim().max(800).optional().default(""),
  heroPosterUrl: z.string().trim().max(800).optional().default("/media/hero-cinematic.jpg"),
  heroHeadline: z.string().trim().min(4).max(180),
  heroSubtitle: z.string().trim().min(4).max(400),
  aiPartnersLabel: z.string().trim().min(2).max(60).optional().default("OFFICIAL AI PARTNERS"),
  aiPartners: z.array(HeroPartnerSchema).max(6),
  marqueeLogos: z.array(MarqueeLogoSchema).max(24),
});

const ALLOWED_VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

const ALLOWED_IMAGE_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/svg+xml",
  "image/avif",
]);

const MAX_UPLOAD_BYTES = 20 * 1024 * 1024; // 20 MiB (safely under Cloudflare KV 25 MiB limit)

function isAuthorized(request: NextRequest): boolean {
  const configuredKey = process.env.MEDIA_ADMIN_KEY;
  if (!configuredKey) return true;
  const headerKey = request.headers.get("x-media-admin-key") || "";
  return headerKey === configuredKey;
}

export async function GET() {
  const config = await getSiteMediaConfig();
  return NextResponse.json(
    {
      ok: true,
      config,
      authRequired: Boolean(process.env.MEDIA_ADMIN_KEY),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}

export async function PUT(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized media admin key" },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = UpdateConfigSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid payload" },
      { status: 400 }
    );
  }

  const saved = await saveSiteMediaConfig({
    ...parsed.data,
    heroPosterUrl: parsed.data.heroPosterUrl || "/media/hero-cinematic.jpg",
    updatedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, config: saved });
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized media admin key" },
      { status: 401 }
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Expected multipart/form-data upload" },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  const kind = String(formData.get("kind") || "logo");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "Missing file field" },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        error: "File must be under 20 MB. For larger videos, paste an external MP4/WebM URL instead.",
      },
      { status: 400 }
    );
  }

  const isVideo = kind === "video";
  const allowed = isVideo ? ALLOWED_VIDEO_TYPES : ALLOWED_IMAGE_TYPES;
  if (!allowed.has(file.type)) {
    return NextResponse.json(
      {
        ok: false,
        error: isVideo
          ? `Unsupported video format (${file.type}). Use MP4 or WebM.`
          : `Unsupported image format (${file.type}). Use PNG, SVG, WebP, or JPG.`,
      },
      { status: 400 }
    );
  }

  const ext =
    file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() ||
    (isVideo ? "mp4" : "png");
  const assetId = `${kind}_${Date.now()}_${crypto.randomUUID().slice(0, 8)}.${ext}`;
  const buffer = await file.arrayBuffer();

  await saveSiteMediaAsset(assetId, buffer, {
    contentType: file.type,
    fileName: file.name,
    size: file.size,
  });

  return NextResponse.json({
    ok: true,
    assetId,
    url: `/api/site-media/asset/${assetId}`,
    contentType: file.type,
    size: file.size,
  });
}
