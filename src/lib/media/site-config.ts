import { getCloudflareContext } from "@opennextjs/cloudflare";

export interface HeroPartnerLogo {
  id: string;
  name: string;
  logoUrl?: string;
}

export interface MarqueeLogoItem {
  id: string;
  name: string;
  subtitle?: string;
  logoUrl?: string;
}

export interface SiteMediaConfig {
  heroVideoUrl: string;
  heroPosterUrl: string;
  heroHeadline: string;
  heroSubtitle: string;
  aiPartnersLabel: string;
  aiPartners: HeroPartnerLogo[];
  marqueeLogos: MarqueeLogoItem[];
  updatedAt: string;
}

export const DEFAULT_SITE_MEDIA_CONFIG: SiteMediaConfig = {
  heroVideoUrl: "",
  heroPosterUrl: "/media/hero-cinematic.jpg",
  heroHeadline: "Engineering the Next Generation of Digital Systems with AI",
  heroSubtitle:
    "AndroidWebDev engineers secure, scalable systems by combining architecture, data engineering, and production AI—helping organizations move from strategy to reliable systems.",
  aiPartnersLabel: "OFFICIAL AI PARTNERS",
  aiPartners: [
    { id: "openai", name: "OpenAI" },
    { id: "anthropic", name: "ANTHROPIC" },
  ],
  marqueeLogos: [
    {
      id: "award-1",
      name: "INDUSTRY CHANGE MAKERS",
      subtitle: "Mobile & Cloud Engineering",
    },
    {
      id: "award-2",
      name: "Deloitte Fast 50",
      subtitle: "High-Growth Engineering",
    },
    {
      id: "award-3",
      name: "Clutch Top 100",
      subtitle: "Android & Next.js Agency",
    },
    {
      id: "award-4",
      name: "Entrepreneur",
      subtitle: "App Development Studio",
    },
    {
      id: "award-5",
      name: "Leadership Excellence",
      subtitle: "Enterprise AI Systems",
    },
    {
      id: "award-6",
      name: "Business Awards",
      subtitle: "Tech Partner of the Year",
    },
  ],
  updatedAt: "2026-12-09T00:00:00.000Z",
};

interface AssetMetadata {
  contentType: string;
  fileName: string;
  size: number;
}

interface MediaKvLike {
  get(key: string): Promise<string | null>;
  get(key: string, type: "arrayBuffer"): Promise<ArrayBuffer | null>;
  getWithMetadata<M = unknown>(
    key: string,
    type: "arrayBuffer"
  ): Promise<{ value: ArrayBuffer | null; metadata: M | null }>;
  put(
    key: string,
    value: string | ArrayBuffer | ArrayBufferView,
    options?: { metadata?: AssetMetadata; expirationTtl?: number }
  ): Promise<void>;
}

const CONFIG_KEY = "site_media_config_v1";
const ASSET_PREFIX = "site_media_asset:";

const memoryConfig = new Map<string, string>();
const memoryAssets = new Map<
  string,
  { data: ArrayBuffer; metadata: AssetMetadata }
>();

async function getKv(): Promise<MediaKvLike | null> {
  try {
    const ctx = await getCloudflareContext({ async: true });
    const env = ctx.env as unknown as { CHAT_KV?: MediaKvLike };
    return env.CHAT_KV ?? null;
  } catch {
    return null;
  }
}

export async function getSiteMediaConfig(): Promise<SiteMediaConfig> {
  const kv = await getKv();
  const raw = kv ? await kv.get(CONFIG_KEY) : (memoryConfig.get(CONFIG_KEY) ?? null);
  if (!raw) {
    return DEFAULT_SITE_MEDIA_CONFIG;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<SiteMediaConfig>;
    return {
      ...DEFAULT_SITE_MEDIA_CONFIG,
      ...parsed,
      aiPartners:
        Array.isArray(parsed.aiPartners) && parsed.aiPartners.length > 0
          ? parsed.aiPartners
          : DEFAULT_SITE_MEDIA_CONFIG.aiPartners,
      marqueeLogos:
        Array.isArray(parsed.marqueeLogos) && parsed.marqueeLogos.length > 0
          ? parsed.marqueeLogos
          : DEFAULT_SITE_MEDIA_CONFIG.marqueeLogos,
    };
  } catch {
    return DEFAULT_SITE_MEDIA_CONFIG;
  }
}

export async function saveSiteMediaConfig(
  config: SiteMediaConfig
): Promise<SiteMediaConfig> {
  const normalized: SiteMediaConfig = {
    ...config,
    updatedAt: new Date().toISOString(),
  };
  const payload = JSON.stringify(normalized);
  const kv = await getKv();
  if (kv) {
    await kv.put(CONFIG_KEY, payload);
  } else {
    memoryConfig.set(CONFIG_KEY, payload);
  }
  return normalized;
}

export async function saveSiteMediaAsset(
  id: string,
  buffer: ArrayBuffer,
  metadata: AssetMetadata
): Promise<void> {
  const key = `${ASSET_PREFIX}${id}`;
  const kv = await getKv();
  if (kv) {
    await kv.put(key, buffer, { metadata });
  } else {
    memoryAssets.set(key, { data: buffer, metadata });
  }
}

export async function getSiteMediaAsset(
  id: string
): Promise<{ data: ArrayBuffer; metadata: AssetMetadata } | null> {
  const key = `${ASSET_PREFIX}${id}`;
  const kv = await getKv();
  if (kv) {
    const res = await kv.getWithMetadata<AssetMetadata>(key, "arrayBuffer");
    if (!res.value) return null;
    return {
      data: res.value,
      metadata: res.metadata ?? {
        contentType: "application/octet-stream",
        fileName: id,
        size: res.value.byteLength,
      },
    };
  }
  return memoryAssets.get(key) ?? null;
}
