import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";

export const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01",
  useCdn: true,
};

export const isSanityConfigured = Boolean(
  sanityConfig.projectId && /^[a-z0-9-]+$/.test(sanityConfig.projectId)
);

export const sanityClient = isSanityConfigured
  ? createClient({
      ...sanityConfig,
      token: process.env.SANITY_API_READ_TOKEN,
      perspective: "published",
    })
  : null;

const builder = isSanityConfigured
  ? createImageUrlBuilder({
      projectId: sanityConfig.projectId,
      dataset: sanityConfig.dataset,
    })
  : null;

export function urlForImage(source: unknown) {
  if (!builder || !source) return null;
  return builder.image(source as Parameters<typeof builder.image>[0]).auto("format");
}

export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
}: {
  query: string;
  params?: Record<string, unknown>;
  tags?: string[];
}): Promise<T | null> {
  if (!sanityClient) {
    return null;
  }

  try {
    return await sanityClient.fetch<T>(query, params, {
      next: {
        revalidate: false,
        tags,
      },
    });
  } catch {
    return null;
  }
}
