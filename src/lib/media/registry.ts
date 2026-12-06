import { urlForImage } from "@/sanity/lib/client";

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

/**
 * CENTRALIZED MEDIA MANAGER
 * Edit any image path, alt text, or dimensions here in ONE place.
 * If an override image is uploaded in Sanity Studio ("Site Media Manager"),
 * resolveMedia() automatically serves the Sanity CDN AVIF/WebP image instead.
 */
export const MEDIA_REGISTRY = {
  heroShowcase: {
    src: "/media/hero-showcase.svg",
    alt: "AndroidWebDev mobile and web engineering showcase",
    width: 960,
    height: 640,
    caption: "Native Android & Next.js App Router Showcase",
  },
  aiLabVisual: {
    src: "/media/ai-lab.svg",
    alt: "AndroidWebDev AI Lab: Enterprise RAG, Agentic Workflows, and On-Device ML",
    width: 800,
    height: 500,
    caption: "Enterprise AI & Guardrails Lab",
  },
  projectFintech: {
    src: "/media/project-fintech.svg",
    alt: "FinTech Mobile Wallet and Real-Time Ledger architecture preview",
    width: 800,
    height: 500,
    caption: "FinTech Mobile + Web Replatform",
  },
  projectHealth: {
    src: "/media/project-health.svg",
    alt: "HIPAA Telemedicine and AI Triage platform preview",
    width: 800,
    height: 500,
    caption: "Healthcare AI & Telehealth Portal",
  },
  projectCommerce: {
    src: "/media/project-commerce.svg",
    alt: "Omnichannel eCommerce and On-Demand Android tracking preview",
    width: 800,
    height: 500,
    caption: "Omnichannel Commerce & Delivery",
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaKey = keyof typeof MEDIA_REGISTRY;

export type SanityMediaOverrides = Partial<Record<MediaKey, unknown>>;

export function resolveMedia(
  key: MediaKey,
  overrides?: SanityMediaOverrides | null
): MediaAsset {
  const fallback = MEDIA_REGISTRY[key];
  const sanityImage = overrides?.[key];
  if (!sanityImage) {
    return fallback;
  }

  const cdnUrl = urlForImage(sanityImage)
    ?.width(fallback.width)
    .height(fallback.height)
    .url();

  if (!cdnUrl) {
    return fallback;
  }

  return {
    ...fallback,
    src: cdnUrl,
  };
}
