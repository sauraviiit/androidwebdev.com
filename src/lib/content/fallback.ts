export interface SeoFields {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  ogImage?: unknown;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AuthorProfile {
  name: string;
  slug: string;
  role: string;
  bio: string;
  linkedinUrl?: string;
  sameAs?: string[];
}

export interface ServiceHero {
  eyebrow: string;
  headline: string;
  subheadline: string;
  cta?: { label: string; href: string };
}

export interface CaseStudySummaryRef {
  slug: string;
  title: string;
  clientName: string;
  roiMetrics: { value: string; label: string }[];
}

export interface ServiceSummaryRef {
  slug: string;
  title: string;
  hero: ServiceHero;
}

export interface ServicePageData {
  slug: string;
  title: string;
  _updatedAt: string;
  hero: ServiceHero;
  deliverables: string[];
  techStack: string[];
  faqs: FaqItem[];
  relatedCaseStudies: CaseStudySummaryRef[];
  seo?: SeoFields;
}

export interface IndustryPageData {
  slug: string;
  title: string;
  _updatedAt: string;
  summary: string;
  challenges: string[];
  complianceBadges: string[];
  solutions: string[];
  faqs: FaqItem[];
  relatedServices: ServiceSummaryRef[];
  seo?: SeoFields;
}

export interface CaseStudyData {
  slug: string;
  title: string;
  _updatedAt: string;
  clientName: string;
  roiMetrics: { value: string; label: string }[];
  architectureSummary: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  techStack: string[];
  seo?: SeoFields;
}

export interface ArticleData {
  slug: string;
  title: string;
  _updatedAt: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  body: string[];
  author: AuthorProfile;
  faqs: FaqItem[];
  ctaService?: ServiceSummaryRef;
  seo?: SeoFields;
}

export const DEFAULT_AUTHOR: AuthorProfile = {
  name: "Saurav Kumar",
  slug: "saurav-kumar",
  role: "Principal Android & Next.js Architect",
  bio: "Designs Kotlin Jetpack Compose apps, RSC-first Next.js platforms, and Cloudflare edge architectures.",
  linkedinUrl: "https://www.linkedin.com/in/sauraviiit/",
  sameAs: ["https://github.com/sauraviiit", "https://www.linkedin.com/in/sauraviiit/"],
};

export const FALLBACK_CASE_STUDIES: CaseStudyData[] = [
  {
    slug: "edge-first-mobile-web-replatform",
    title: "Edge-First Replatform for Mobile & Web",
    _updatedAt: "2026-12-06T00:00:00Z",
    clientName: "FinPulse Systems",
    roiMetrics: [
      { value: "22%", label: "Higher Conversion" },
      { value: "1.1s", label: "Mobile LCP (P75)" },
      { value: "< 2s", label: "Sanity Publish-to-Live" },
    ],
    architectureSummary:
      "Replaced a monolithic SPA with Next.js App Router on Cloudflare Workers, HMAC-verified Sanity On-Demand ISR, and a native Kotlin Jetpack Compose companion app.",
    testimonial: {
      quote:
        "Our mobile conversion jumped 22% within 30 days of shipping the RSC storefront and native Android app.",
      author: "Engineering Lead",
      role: "FinPulse Systems",
    },
    techStack: ["Next.js", "TypeScript", "Sanity.io", "Cloudflare Workers", "Kotlin"],
    seo: {
      metaTitle: "FinPulse Case Study: 22% Higher Conversion | AndroidWebDev",
      metaDescription:
        "How FinPulse achieved 1.1s LCP and 22% higher conversion using Next.js App Router, Sanity ISR, and Kotlin.",
      noIndex: false,
    },
  },
];

export const FALLBACK_SERVICES: ServicePageData[] = [
  {
    slug: "android-app-development",
    title: "Native Android App Development",
    _updatedAt: "2026-12-06T00:00:00Z",
    hero: {
      eyebrow: "Kotlin & Jetpack Compose",
      headline: "Native Android Apps Built for 60fps & Play Store Scale",
      subheadline:
        "Modular MVVM/MVI Android applications with offline-first Room caching, Material 3 UI, and automated Play Console release pipelines.",
      cta: { label: "Scope Your Android App", href: "/#contact" },
    },
    deliverables: [
      "Clean modular Kotlin + Hilt DI architecture",
      "60fps Jetpack Compose & Material 3 interface",
      "Offline-first Room & DataStore sync",
      "Play Integrity, Crashlytics & Baseline Profiles",
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Coroutines & Flow", "Room", "Hilt", "Firebase"],
    faqs: [
      {
        question: "How long does an Android MVP take to ship?",
        answer:
          "A focused Android MVP with core flows, auth, and API integration typically ships in 4 to 8 weeks with weekly testable APK builds.",
      },
      {
        question: "Do you handle Play Store submission and compliance?",
        answer:
          "Yes — we configure app signing, Play Integrity, privacy disclosures, staged rollouts, and crash diagnostics.",
      },
    ],
    relatedCaseStudies: [
      {
        slug: FALLBACK_CASE_STUDIES[0]!.slug,
        title: FALLBACK_CASE_STUDIES[0]!.title,
        clientName: FALLBACK_CASE_STUDIES[0]!.clientName,
        roiMetrics: FALLBACK_CASE_STUDIES[0]!.roiMetrics,
      },
    ],
    seo: {
      metaTitle: "Native Android App Development (Kotlin) | AndroidWebDev",
      metaDescription:
        "Modular Kotlin and Jetpack Compose Android engineering with offline sync and automated Play Store delivery.",
      noIndex: false,
    },
  },
  {
    slug: "nextjs-web-platforms",
    title: "Next.js Web Platforms & SEO Architecture",
    _updatedAt: "2026-12-06T00:00:00Z",
    hero: {
      eyebrow: "App Router & Sanity ISR",
      headline: "RSC-First Next.js Platforms With 95+ Core Web Vitals",
      subheadline:
        "Type-safe Next.js App Router platforms powered by Sanity CMS, On-Demand ISR (<2s refresh), and Cloudflare edge hosting.",
      cta: { label: "Plan Your Web Platform", href: "/#contact" },
    },
    deliverables: [
      "React Server Components with minimal client JS",
      "Sanity.io CMS + HMAC On-Demand ISR",
      "Type-safe JSON-LD & programmatic SEO silos",
      "LCP < 1.8s, INP < 100ms, CLS < 0.05 budgets",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "Cloudflare Workers"],
    faqs: [
      {
        question: "Why Next.js App Router with On-Demand ISR?",
        answer:
          "Static routes serve from the global edge in milliseconds while Sanity webhooks instantly revalidate edited pages without full rebuilds.",
      },
    ],
    relatedCaseStudies: [
      {
        slug: FALLBACK_CASE_STUDIES[0]!.slug,
        title: FALLBACK_CASE_STUDIES[0]!.title,
        clientName: FALLBACK_CASE_STUDIES[0]!.clientName,
        roiMetrics: FALLBACK_CASE_STUDIES[0]!.roiMetrics,
      },
    ],
    seo: {
      metaTitle: "Next.js App Router & Sanity CMS Engineering | AndroidWebDev",
      metaDescription:
        "High-speed Next.js App Router web platforms with Sanity On-Demand ISR, strict SEO silos, and Cloudflare edge caching.",
      noIndex: false,
    },
  },
  {
    slug: "edge-apis-and-cloud",
    title: "Edge APIs & Cloud Security",
    _updatedAt: "2026-12-06T00:00:00Z",
    hero: {
      eyebrow: "Cloudflare Workers & Zero-Trust",
      headline: "Low-Latency Edge APIs & Hardened Security Pipelines",
      subheadline:
        "Shared REST/GraphQL backends for Android and Web with Turnstile bot protection, HMAC webhooks, and strict CSP.",
      cta: { label: "Harden Your Infrastructure", href: "/#contact" },
    },
    deliverables: [
      "Rate-limited API routes & Turnstile protection",
      "HMAC-SHA256 webhook verification",
      "Strict CSP, HSTS & WAF security headers",
      "GitHub Actions + Lighthouse CI quality gates",
    ],
    techStack: ["Cloudflare Workers", "Node.js", "PostgreSQL", "Turnstile", "GitHub Actions"],
    faqs: [
      {
        question: "Can our Android app and Web platform share one backend?",
        answer:
          "Yes — we design unified typed APIs and authentication flows shared cleanly across Android and web.",
      },
    ],
    relatedCaseStudies: [],
    seo: {
      metaTitle: "Cloudflare Edge APIs & Web Security | AndroidWebDev",
      metaDescription:
        "Rate-limited edge APIs, Turnstile bot protection, HMAC webhooks, and strict CSP engineering.",
      noIndex: false,
    },
  },
];

const SERVICE_REFS: ServiceSummaryRef[] = FALLBACK_SERVICES.map((s) => ({
  slug: s.slug,
  title: s.title,
  hero: s.hero,
}));

export const FALLBACK_INDUSTRIES: IndustryPageData[] = [
  {
    slug: "saas-and-developer-tools",
    title: "SaaS & Developer Platforms",
    _updatedAt: "2026-12-06T00:00:00Z",
    summary:
      "High-velocity marketing silos, interactive ROI calculators, and companion Android apps for B2B SaaS teams.",
    challenges: [
      "Slow client-heavy marketing pages inflating paid CAC",
      "Engineering bottlenecks for every landing page or SEO silo launch",
    ],
    complianceBadges: ["SOC 2", "GDPR", "ISO 27001"],
    solutions: [
      "Sub-second Next.js App Router silos backed by Sanity CMS",
      "Interactive ROI calculators and Turnstile-protected lead capture",
    ],
    faqs: [
      {
        question: "How fast can marketing launch new SEO pages?",
        answer:
          "With Sanity page-builder schemas and On-Demand ISR, new industry or feature pages publish globally in under 2 seconds.",
      },
    ],
    relatedServices: [SERVICE_REFS[1]!, SERVICE_REFS[2]!],
    seo: {
      metaTitle: "SaaS Web & Android Engineering | AndroidWebDev",
      metaDescription:
        "Fast Next.js SEO silos, interactive calculators, and companion Android apps for SaaS companies.",
      noIndex: false,
    },
  },
  {
    slug: "fintech-and-commerce",
    title: "Fintech & Mobile Commerce",
    _updatedAt: "2026-12-06T00:00:00Z",
    summary:
      "Secure, low-latency Android checkout flows and compliant web dashboards engineered for user trust.",
    challenges: [
      "Checkout drop-offs on congested mobile networks",
      "Strict compliance, CSP hardening, and bot/fraud abuse",
    ],
    complianceBadges: ["PCI-DSS", "GDPR", "HIPAA"],
    solutions: [
      "Offline-resilient Kotlin flows and edge-cached web storefronts",
      "Hardened APIs with Turnstile, rate limits, and HMAC verification",
    ],
    faqs: [
      {
        question: "How do you protect fintech lead and checkout endpoints?",
        answer:
          "We pair Cloudflare WAF + Turnstile challenges with strict CSP headers, rate limiting, and HMAC-signed webhooks.",
      },
    ],
    relatedServices: [SERVICE_REFS[0]!, SERVICE_REFS[2]!],
    seo: {
      metaTitle: "Fintech & Commerce Android/Web Engineering | AndroidWebDev",
      metaDescription:
        "PCI-DSS and GDPR-aware Kotlin Android apps and hardened Next.js edge storefronts.",
      noIndex: false,
    },
  },
];

export const FALLBACK_GUIDES: ArticleData[] = [
  {
    slug: "nextjs-seo-silo-architecture",
    title: "Complete Guide to Next.js SEO Silos & On-Demand ISR",
    _updatedAt: "2026-12-06T00:00:00Z",
    publishedAt: "2026-12-06",
    readTime: "6 min read",
    excerpt:
      "How to structure /services, /industries, and /guides silos with React.cache(), type-safe JSON-LD, and Sanity webhooks.",
    body: [
      "Programmatic B2B SEO works best when URL silos mirror buyer intent: Services, Industries, Case Studies, and Technical Guides linked bidirectionally.",
      "Wrapping Sanity GROQ queries in React cache() prevents duplicate CMS fetches between generateMetadata() and the page component during a single render pass.",
      "Combining strict schema-dts JSON-LD scripts with dynamic /api/og cards ensures every route ships rich search snippets and crisp social previews automatically.",
    ],
    author: DEFAULT_AUTHOR,
    faqs: [
      {
        question: "Why wrap Sanity queries in React.cache()?",
        answer:
          "Next.js invokes both generateMetadata() and your Server Component on the same request; React.cache() deduplicates the Sanity fetch so it runs only once.",
      },
    ],
    ctaService: SERVICE_REFS[1],
    seo: {
      metaTitle: "Next.js SEO Silos & On-Demand ISR Guide | AndroidWebDev",
      metaDescription:
        "Learn how to build React.cache() deduplicated Sanity queries, schema-dts JSON-LD, and dynamic OG images.",
      noIndex: false,
    },
  },
];

export const FALLBACK_POSTS: ArticleData[] = [
  {
    slug: "rsc-first-nextjs-on-cloudflare",
    title: "RSC-First Next.js Architecture on Cloudflare Workers",
    _updatedAt: "2026-12-06T00:00:00Z",
    publishedAt: "2026-12-06",
    readTime: "4 min read",
    excerpt:
      "How keeping 'use client' on leaf components and pairing Sanity webhooks with On-Demand ISR keeps Lighthouse at 99.",
    body: [
      "Defaulting every route and layout to React Server Components eliminates unnecessary hydration JavaScript from marketing pages.",
      "Only genuine interactive leaves—such as lead forms, calculators, and mobile navigation drawers—need 'use client'.",
      "Combined with Cloudflare's global network via @opennextjs/cloudflare and HMAC-verified Sanity revalidation webhooks, teams get static speed with instant content updates.",
    ],
    author: DEFAULT_AUTHOR,
    faqs: [
      {
        question: "Does OpenNext support App Router API routes on Cloudflare?",
        answer:
          "Yes — @opennextjs/cloudflare runs App Router SSR, dynamic OG routes, and /api/* handlers directly on Cloudflare Workers.",
      },
    ],
    ctaService: SERVICE_REFS[1],
    seo: {
      metaTitle: "RSC-First Next.js on Cloudflare Workers | AndroidWebDev",
      metaDescription:
        "Keep client JS minimal and ship 99 Lighthouse scores using Next.js App Router on Cloudflare Workers.",
      noIndex: false,
    },
  },
];

export const FALLBACK_FAQS: FaqItem[] = [
  {
    question: "Why use React Server Components by default?",
    answer:
      "Keeping pages as Server Components ships zero extra JavaScript for static sections, directly improving LCP, INP, and mobile Lighthouse scores.",
  },
  {
    question: "How does Sanity On-Demand Revalidation work?",
    answer:
      "When content is published in Sanity Studio (/studio), a signed HMAC webhook hits /api/revalidate and calls revalidateTag() so only the updated route refreshes in under 2 seconds.",
  },
  {
    question: "How do you prevent duplicate Sanity fetches in generateMetadata?",
    answer:
      "All GROQ fetchers in src/sanity/lib/queries.ts are wrapped in React.cache(), deduplicating metadata and page component queries per request.",
  },
];
