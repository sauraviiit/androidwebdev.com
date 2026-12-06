import type {
  Article,
  BreadcrumbList,
  FAQPage,
  Organization,
  Service,
  TechArticle,
  WebSite,
  WithContext,
} from "schema-dts";
import type { AuthorProfile, FaqItem } from "@/lib/content/fallback";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://androidwebdev.com";

export const SITE_NAME = "AndroidWebDev";

export type JsonLdThing =
  | WithContext<Organization>
  | WithContext<WebSite>
  | WithContext<Service>
  | WithContext<BreadcrumbList>
  | WithContext<FAQPage>
  | WithContext<TechArticle>
  | WithContext<Article>;

export function serializeJsonLd(data: JsonLdThing | JsonLdThing[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationSchema(): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description:
      "Android & Modern Web Engineering Studio building Kotlin Android apps, Next.js platforms, and Cloudflare edge architectures.",
    sameAs: ["https://github.com/sauraviiit/androidwebdev.com"],
  };
}

export function buildWebSiteSchema(): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildBreadcrumbSchema(
  items: ReadonlyArray<{ name: string; path: string }>
): WithContext<BreadcrumbList> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path.startsWith("/") ? item.path : `/${item.path}`}`,
    })),
  };
}

export function buildServiceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}): WithContext<Service> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType || input.name,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    url: `${SITE_URL}${input.path}`,
  };
}

export function buildFaqSchema(
  faqs: ReadonlyArray<FaqItem>
): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildTechArticleSchema(input: {
  headline: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  author: AuthorProfile;
}): WithContext<TechArticle> {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: input.headline,
    description: input.description,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt,
    mainEntityOfPage: `${SITE_URL}${input.path}`,
    author: {
      "@type": "Person",
      name: input.author.name,
      jobTitle: input.author.role,
      sameAs: input.author.sameAs,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildArticleSchema(input: {
  headline: string;
  description: string;
  path: string;
  updatedAt: string;
}): WithContext<Article> {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    datePublished: input.updatedAt,
    dateModified: input.updatedAt,
    mainEntityOfPage: `${SITE_URL}${input.path}`,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}
