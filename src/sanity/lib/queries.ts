import { groq } from "next-sanity";
import { cache } from "react";
import {
  FALLBACK_CASE_STUDIES,
  FALLBACK_GUIDES,
  FALLBACK_INDUSTRIES,
  FALLBACK_POSTS,
  FALLBACK_SERVICES,
  type ArticleData,
  type CaseStudyData,
  type IndustryPageData,
  type ServicePageData,
} from "@/lib/content/fallback";
import { sanityFetch } from "./client";

const SEO_PROJECTION = `
  seo {
    metaTitle,
    metaDescription,
    canonicalUrl,
    noIndex,
    ogImage
  }
`;

export const SERVICES_QUERY = groq`
  *[_type == "servicePage"] | order(order asc) {
    "slug": slug.current,
    title,
    _updatedAt,
    hero,
    deliverables,
    techStack,
    faqs,
    relatedCaseStudies[]-> {
      "slug": slug.current,
      title,
      clientName,
      roiMetrics
    },
    ${SEO_PROJECTION}
  }
`;

export const SERVICE_BY_SLUG_QUERY = groq`
  *[_type == "servicePage" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    _updatedAt,
    hero,
    deliverables,
    techStack,
    faqs,
    relatedCaseStudies[]-> {
      "slug": slug.current,
      title,
      clientName,
      roiMetrics
    },
    ${SEO_PROJECTION}
  }
`;

export const INDUSTRIES_QUERY = groq`
  *[_type == "industryPage"] | order(title asc) {
    "slug": slug.current,
    title,
    _updatedAt,
    summary,
    challenges,
    complianceBadges,
    solutions,
    faqs,
    relatedServices[]-> {
      "slug": slug.current,
      title,
      hero
    },
    ${SEO_PROJECTION}
  }
`;

export const INDUSTRY_BY_SLUG_QUERY = groq`
  *[_type == "industryPage" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    _updatedAt,
    summary,
    challenges,
    complianceBadges,
    solutions,
    faqs,
    relatedServices[]-> {
      "slug": slug.current,
      title,
      hero
    },
    ${SEO_PROJECTION}
  }
`;

export const CASE_STUDIES_QUERY = groq`
  *[_type == "caseStudy"] | order(_updatedAt desc) {
    "slug": slug.current,
    title,
    _updatedAt,
    clientName,
    roiMetrics,
    architectureSummary,
    testimonial,
    techStack,
    ${SEO_PROJECTION}
  }
`;

export const CASE_STUDY_BY_SLUG_QUERY = groq`
  *[_type == "caseStudy" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    _updatedAt,
    clientName,
    roiMetrics,
    architectureSummary,
    testimonial,
    techStack,
    ${SEO_PROJECTION}
  }
`;

const ARTICLE_PROJECTION = `
  "slug": slug.current,
  title,
  _updatedAt,
  publishedAt,
  readTime,
  excerpt,
  body,
  faqs,
  author-> {
    name,
    "slug": slug.current,
    role,
    bio,
    sameAs
  },
  ctaService-> {
    "slug": slug.current,
    title,
    hero
  },
  ${SEO_PROJECTION}
`;

export const GUIDES_QUERY = groq`
  *[_type == "guide"] | order(publishedAt desc) {
    ${ARTICLE_PROJECTION}
  }
`;

export const GUIDE_BY_SLUG_QUERY = groq`
  *[_type == "guide" && slug.current == $slug][0] {
    ${ARTICLE_PROJECTION}
  }
`;

export const POSTS_QUERY = groq`
  *[_type == "post"] | order(publishedAt desc) {
    ${ARTICLE_PROJECTION}
  }
`;

export const POST_BY_SLUG_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
    ${ARTICLE_PROJECTION}
  }
`;

export interface SitemapDoc {
  _type: "servicePage" | "industryPage" | "caseStudy" | "guide" | "post";
  slug: string;
  _updatedAt: string;
}

export const SITEMAP_QUERY = groq`
  *[
    _type in ["servicePage", "industryPage", "caseStudy", "guide", "post"]
    && defined(slug.current)
    && seo.noIndex != true
  ] {
    _type,
    "slug": slug.current,
    _updatedAt
  }
`;

export const getServices = cache(async (): Promise<ServicePageData[]> => {
  const cms = await sanityFetch<ServicePageData[]>({
    query: SERVICES_QUERY,
    tags: ["servicePage"],
  });
  return cms && cms.length > 0 ? cms : FALLBACK_SERVICES;
});

export const getServiceBySlug = cache(
  async (slug: string): Promise<ServicePageData | null> => {
    const cms = await sanityFetch<ServicePageData>({
      query: SERVICE_BY_SLUG_QUERY,
      params: { slug },
      tags: ["servicePage", `servicePage:${slug}`],
    });
    return cms ?? FALLBACK_SERVICES.find((s) => s.slug === slug) ?? null;
  }
);

export const getIndustries = cache(async (): Promise<IndustryPageData[]> => {
  const cms = await sanityFetch<IndustryPageData[]>({
    query: INDUSTRIES_QUERY,
    tags: ["industryPage"],
  });
  return cms && cms.length > 0 ? cms : FALLBACK_INDUSTRIES;
});

export const getIndustryBySlug = cache(
  async (slug: string): Promise<IndustryPageData | null> => {
    const cms = await sanityFetch<IndustryPageData>({
      query: INDUSTRY_BY_SLUG_QUERY,
      params: { slug },
      tags: ["industryPage", `industryPage:${slug}`],
    });
    return cms ?? FALLBACK_INDUSTRIES.find((i) => i.slug === slug) ?? null;
  }
);

export const getCaseStudies = cache(async (): Promise<CaseStudyData[]> => {
  const cms = await sanityFetch<CaseStudyData[]>({
    query: CASE_STUDIES_QUERY,
    tags: ["caseStudy"],
  });
  return cms && cms.length > 0 ? cms : FALLBACK_CASE_STUDIES;
});

export const getCaseStudyBySlug = cache(
  async (slug: string): Promise<CaseStudyData | null> => {
    const cms = await sanityFetch<CaseStudyData>({
      query: CASE_STUDY_BY_SLUG_QUERY,
      params: { slug },
      tags: ["caseStudy", `caseStudy:${slug}`],
    });
    return cms ?? FALLBACK_CASE_STUDIES.find((c) => c.slug === slug) ?? null;
  }
);

export const getGuides = cache(async (): Promise<ArticleData[]> => {
  const cms = await sanityFetch<ArticleData[]>({
    query: GUIDES_QUERY,
    tags: ["guide"],
  });
  return cms && cms.length > 0 ? cms : FALLBACK_GUIDES;
});

export const getGuideBySlug = cache(
  async (slug: string): Promise<ArticleData | null> => {
    const cms = await sanityFetch<ArticleData>({
      query: GUIDE_BY_SLUG_QUERY,
      params: { slug },
      tags: ["guide", `guide:${slug}`],
    });
    return cms ?? FALLBACK_GUIDES.find((g) => g.slug === slug) ?? null;
  }
);

export const getPosts = cache(async (): Promise<ArticleData[]> => {
  const cms = await sanityFetch<ArticleData[]>({
    query: POSTS_QUERY,
    tags: ["post"],
  });
  return cms && cms.length > 0 ? cms : FALLBACK_POSTS;
});

export const getPostBySlug = cache(
  async (slug: string): Promise<ArticleData | null> => {
    const cms = await sanityFetch<ArticleData>({
      query: POST_BY_SLUG_QUERY,
      params: { slug },
      tags: ["post", `post:${slug}`],
    });
    return cms ?? FALLBACK_POSTS.find((p) => p.slug === slug) ?? null;
  }
);

export const getSitemapDocuments = cache(async (): Promise<SitemapDoc[]> => {
  const cms = await sanityFetch<SitemapDoc[]>({
    query: SITEMAP_QUERY,
    tags: ["servicePage", "industryPage", "caseStudy", "guide", "post"],
  });
  if (cms && cms.length > 0) {
    return cms;
  }

  return [
    ...FALLBACK_SERVICES.filter((s) => !s.seo?.noIndex).map((s) => ({
      _type: "servicePage" as const,
      slug: s.slug,
      _updatedAt: s._updatedAt,
    })),
    ...FALLBACK_INDUSTRIES.filter((i) => !i.seo?.noIndex).map((i) => ({
      _type: "industryPage" as const,
      slug: i.slug,
      _updatedAt: i._updatedAt,
    })),
    ...FALLBACK_CASE_STUDIES.filter((c) => !c.seo?.noIndex).map((c) => ({
      _type: "caseStudy" as const,
      slug: c.slug,
      _updatedAt: c._updatedAt,
    })),
    ...FALLBACK_GUIDES.filter((g) => !g.seo?.noIndex).map((g) => ({
      _type: "guide" as const,
      slug: g.slug,
      _updatedAt: g._updatedAt,
    })),
    ...FALLBACK_POSTS.filter((p) => !p.seo?.noIndex).map((p) => ({
      _type: "post" as const,
      slug: p.slug,
      _updatedAt: p._updatedAt,
    })),
  ];
});
