import type { Metadata } from "next";
import type { SeoFields } from "@/lib/content/fallback";
import { SITE_NAME, SITE_URL } from "@/lib/seo/schema";
import { urlForImage } from "@/sanity/lib/client";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  silo?: string;
  seo?: SeoFields;
}

export function buildOgFallbackUrl(title: string, silo?: string): string {
  const params = new URLSearchParams({ title });
  if (silo) {
    params.set("silo", silo);
  }
  return `${SITE_URL}/api/og?${params.toString()}`;
}

export function buildMetadata({
  title,
  description,
  path,
  silo,
  seo,
}: BuildPageMetadataInput): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const resolvedTitle = seo?.metaTitle || title;
  const resolvedDescription = seo?.metaDescription || description;
  const canonical = seo?.canonicalUrl || `${SITE_URL}${normalizedPath}`;
  const noIndex = Boolean(seo?.noIndex);

  const customOgUrl = seo?.ogImage
    ? urlForImage(seo.ogImage)?.width(1200).height(630).url() ?? null
    : null;
  const ogImageUrl = customOgUrl || buildOgFallbackUrl(resolvedTitle, silo);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [ogImageUrl],
    },
  };
}
