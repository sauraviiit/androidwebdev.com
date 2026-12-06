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
    src: "/media/hero-cinematic.jpg",
    alt: "AndroidWebDev engineers reviewing 3D holographic AI and mobile architecture",
    width: 1280,
    height: 720,
    caption: "Enterprise AI, Mobile & Cloud Engineering",
  },
  aiLabVisual: {
    src: "/media/ai-lab-cinematic.jpg",
    alt: "AndroidWebDev AI Lab: Enterprise RAG, Agentic Workflows, and Neural Engineering",
    width: 1280,
    height: 720,
    caption: "AndroidWebDev AI Lab",
  },
  projectFintech: {
    src: "/media/project-fintech.jpg",
    alt: "FinTech Mobile Wallet and Real-Time Ledger architecture preview",
    width: 1280,
    height: 720,
    caption: "FinTech Mobile + Web Replatform",
  },
  projectHealth: {
    src: "/media/project-health.jpg",
    alt: "HIPAA Telemedicine and AI Triage platform preview",
    width: 1280,
    height: 720,
    caption: "Healthcare AI & Telehealth Portal",
  },
  projectCommerce: {
    src: "/media/project-commerce.jpg",
    alt: "Omnichannel eCommerce and On-Demand Android tracking preview",
    width: 1280,
    height: 720,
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
