import type { MediaKey } from "@/lib/media/registry";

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
  category?: "FinTech" | "Healthcare AI" | "SaaS & Cloud" | "Mobile Commerce";
  mediaKey?: MediaKey;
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
    title: "Edge-First FinTech Mobile & Web Replatform",
    _updatedAt: "2026-12-07T00:00:00Z",
    clientName: "Sample Architecture · FinTech",
    category: "FinTech",
    mediaKey: "projectFintech",
    roiMetrics: [
      { value: "+22%", label: "Higher Conversion" },
      { value: "1.1s", label: "Mobile LCP (P75)" },
      { value: "99.98%", label: "Crash-Free Sessions" },
    ],
    architectureSummary:
      "Replaced a monolithic SPA with Next.js App Router on Cloudflare Workers, HMAC-verified Sanity On-Demand ISR, and a native Kotlin Jetpack Compose wallet app.",
    testimonial: {
      quote:
        "Editable placeholder testimonial — replace with your own client feedback directly in Sanity Studio or fallback.ts.",
      author: "Product Lead",
      role: "Sample FinTech Partner",
    },
    techStack: ["Kotlin", "Jetpack Compose", "Next.js", "Sanity.io", "Cloudflare Workers"],
    seo: {
      metaTitle: "FinTech Mobile & Web Case Study | AndroidWebDev",
      metaDescription:
        "How an edge-first Next.js App Router and Kotlin Jetpack Compose architecture achieved 1.1s LCP and 22% higher conversion.",
      noIndex: false,
    },
  },
  {
    slug: "hipaa-telehealth-ai-triage",
    title: "HIPAA Telemedicine & AI Patient Triage Portal",
    _updatedAt: "2026-12-07T00:00:00Z",
    clientName: "Sample Architecture · Healthcare AI",
    category: "Healthcare AI",
    mediaKey: "projectHealth",
    roiMetrics: [
      { value: "43%", label: "Faster Intake" },
      { value: "HIPAA", label: "BAA Guardrails" },
      { value: "< 2s", label: "CMS Updates" },
    ],
    architectureSummary:
      "Built a HIPAA-aligned patient intake chatbot and WebRTC video consultation platform connecting Kotlin Android apps with FHIR/HL7 clinician dashboards.",
    testimonial: {
      quote:
        "Editable placeholder testimonial — swap this copy and screenshot in MEDIA_REGISTRY or Sanity Studio.",
      author: "Clinical Ops Director",
      role: "Sample HealthTech Partner",
    },
    techStack: ["Kotlin", "Next.js RSC", "BAA LLM API", "WebRTC", "HL7/FHIR"],
    seo: {
      metaTitle: "HIPAA Telemedicine & AI Triage Case Study | AndroidWebDev",
      metaDescription:
        "HIPAA-ready AI intake and native Android telemedicine architecture with 43% faster patient routing.",
      noIndex: false,
    },
  },
  {
    slug: "omnichannel-commerce-android-next",
    title: "Omnichannel Mobile Commerce & Live Order Tracking",
    _updatedAt: "2026-12-07T00:00:00Z",
    clientName: "Sample Architecture · Commerce",
    category: "Mobile Commerce",
    mediaKey: "projectCommerce",
    roiMetrics: [
      { value: "3.2x", label: "Faster Page Loads" },
      { value: "98", label: "Mobile Lighthouse" },
      { value: "60fps", label: "Live Map Tracking" },
    ],
    architectureSummary:
      "Engineered an edge-cached Next.js commerce storefront paired with a 60fps Jetpack Compose Android ordering & real-time WebSocket delivery tracker.",
    testimonial: {
      quote:
        "Editable placeholder testimonial — customize client metrics and imagery from one centralized registry.",
      author: "VP Engineering",
      role: "Sample Commerce Partner",
    },
    techStack: ["Next.js", "Tailwind CSS", "Kotlin", "WebSockets", "Cloudflare Edge"],
    seo: {
      metaTitle: "Omnichannel Commerce Case Study | AndroidWebDev",
      metaDescription:
        "Sub-second Next.js storefront and 60fps Kotlin Android delivery tracking architecture.",
      noIndex: false,
    },
  },
];

export const FALLBACK_SERVICES: ServicePageData[] = [
  {
    slug: "android-app-development",
    title: "Mobile App Development",
    _updatedAt: "2026-12-07T00:00:00Z",
    hero: {
      eyebrow: "Android, iOS & Cross-Platform",
      headline: "Native Mobile Apps Built for 60fps & Store Scale",
      subheadline:
        "Modular Kotlin & Jetpack Compose Android applications, iOS/cross-platform builds, offline-first Room sync, and automated Play Console pipelines.",
      cta: { label: "Scope Your Mobile App", href: "/cost-calculator" },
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
        question: "How long does a mobile MVP take to ship?",
        answer:
          "A focused MVP with core user flows, auth, and API integration typically ships in 6 to 8 weeks with weekly testable builds.",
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
      metaTitle: "Mobile App Development (Android & Cross-Platform) | AndroidWebDev",
      metaDescription:
        "Modular Kotlin and Jetpack Compose mobile engineering with offline sync and automated store delivery.",
      noIndex: false,
    },
  },
  {
    slug: "nextjs-web-platforms",
    title: "Custom Web & SaaS Engineering",
    _updatedAt: "2026-12-07T00:00:00Z",
    hero: {
      eyebrow: "Next.js App Router & Sanity ISR",
      headline: "RSC-First Web & SaaS Platforms With 95+ Core Web Vitals",
      subheadline:
        "Enterprise SaaS portals, multi-tenant web applications, Sanity CMS with <2s On-Demand ISR, and programmatic SEO silos.",
      cta: { label: "Plan Your Web Platform", href: "/cost-calculator" },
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
        slug: FALLBACK_CASE_STUDIES[2]!.slug,
        title: FALLBACK_CASE_STUDIES[2]!.title,
        clientName: FALLBACK_CASE_STUDIES[2]!.clientName,
        roiMetrics: FALLBACK_CASE_STUDIES[2]!.roiMetrics,
      },
    ],
    seo: {
      metaTitle: "Custom Web & SaaS Development (Next.js) | AndroidWebDev",
      metaDescription:
        "High-speed Next.js App Router web platforms with Sanity On-Demand ISR, strict SEO silos, and Cloudflare edge caching.",
      noIndex: false,
    },
  },
  {
    slug: "ai-and-generative-ai",
    title: "AI & Generative AI Solutions",
    _updatedAt: "2026-12-07T00:00:00Z",
    hero: {
      eyebrow: "Agentic AI, RAG & ML",
      headline: "Production AI Agents, RAG Pipelines & Copilot Engineering",
      subheadline:
        "Enterprise GenAI assistants, retrieval-augmented generation (RAG) over private docs, PII redaction guardrails, and on-device mobile ML.",
      cta: { label: "Estimate AI Build Cost", href: "/cost-to-build/hipaa-compliant-ai-medical-chatbot" },
    },
    deliverables: [
      "Grounded RAG pipelines with vector citations",
      "Agentic workflows integrated with ERP/CRM APIs",
      "PII scrubbing & BAA-compliant LLM routing",
      "Evaluation harnesses & latency optimization",
    ],
    techStack: ["LLM APIs", "Vector Search", "Next.js Edge", "Python", "Kotlin ML"],
    faqs: [
      {
        question: "How do you prevent AI hallucinations in enterprise apps?",
        answer:
          "We use strict retrieval grounding, citation verification, deterministic schema outputs, and human-in-the-loop escalation for high-risk actions.",
      },
    ],
    relatedCaseStudies: [
      {
        slug: FALLBACK_CASE_STUDIES[1]!.slug,
        title: FALLBACK_CASE_STUDIES[1]!.title,
        clientName: FALLBACK_CASE_STUDIES[1]!.clientName,
        roiMetrics: FALLBACK_CASE_STUDIES[1]!.roiMetrics,
      },
    ],
    seo: {
      metaTitle: "AI & Generative AI Development Services | AndroidWebDev",
      metaDescription:
        "Enterprise AI agents, RAG chatbots, and compliance-first LLM engineering for web and mobile.",
      noIndex: false,
    },
  },
  {
    slug: "ui-ux-product-design",
    title: "UI/UX & Product Design",
    _updatedAt: "2026-12-07T00:00:00Z",
    hero: {
      eyebrow: "Design Systems & Prototyping",
      headline: "Conversion-Focused Product Design & Component Systems",
      subheadline:
        "User research, information architecture, clickable prototypes, Material 3 mobile kits, and accessible Radix/Tailwind design systems.",
      cta: { label: "Start Design Discovery", href: "/cost-calculator" },
    },
    deliverables: [
      "User journeys, wireframes & clickable Figma flows",
      "Accessible WCAG-aligned component libraries",
      "Mobile-first Material 3 & web design tokens",
      "Interactive UX audits for conversion lift",
    ],
    techStack: ["Figma", "Design Tokens", "Radix UI", "Tailwind CSS", "Material 3"],
    faqs: [
      {
        question: "Do we get reusable code components along with Figma files?",
        answer:
          "Yes — our design systems map 1:1 to production React/Tailwind and Jetpack Compose tokens.",
      },
    ],
    relatedCaseStudies: [],
    seo: {
      metaTitle: "UI/UX Product Design & Design Systems | AndroidWebDev",
      metaDescription:
        "User research, prototyping, and accessible web & mobile design systems built to convert.",
      noIndex: false,
    },
  },
  {
    slug: "edge-apis-and-cloud",
    title: "Cloud, DevOps & Edge Security",
    _updatedAt: "2026-12-07T00:00:00Z",
    hero: {
      eyebrow: "Cloudflare Workers, CI/CD & QA",
      headline: "Low-Latency Edge APIs & Zero-Trust Cloud Infrastructure",
      subheadline:
        "Shared REST/GraphQL backends for Android and Web with Turnstile bot protection, HMAC webhooks, automated QA, and strict CSP.",
      cta: { label: "Harden Your Infrastructure", href: "/cost-calculator" },
    },
    deliverables: [
      "Rate-limited API routes & Turnstile protection",
      "HMAC-SHA256 webhook verification",
      "Strict CSP, HSTS & Cloudflare WAF rules",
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
    relatedCaseStudies: [
      {
        slug: FALLBACK_CASE_STUDIES[0]!.slug,
        title: FALLBACK_CASE_STUDIES[0]!.title,
        clientName: FALLBACK_CASE_STUDIES[0]!.clientName,
        roiMetrics: FALLBACK_CASE_STUDIES[0]!.roiMetrics,
      },
    ],
    seo: {
      metaTitle: "Cloud, DevOps & Edge Security Engineering | AndroidWebDev",
      metaDescription:
        "Rate-limited edge APIs, Turnstile bot protection, HMAC webhooks, and automated CI/CD QA.",
      noIndex: false,
    },
  },
  {
    slug: "dedicated-engineering-teams",
    title: "Dedicated Engineering Teams",
    _updatedAt: "2026-12-07T00:00:00Z",
    hero: {
      eyebrow: "Embedded Agile Squads",
      headline: "Dedicated Android, Next.js & AI Pods Ready in Days",
      subheadline:
        "Scale your product roadmap with full-time senior mobile, web, and AI engineers integrated directly into your Slack, GitHub, and sprint rituals.",
      cta: { label: "Estimate Dedicated Team", href: "/cost-calculator?engagement=dedicated-team" },
    },
    deliverables: [
      "Pre-vetted Kotlin, Next.js & AI engineers",
      "Two-week sprint cadence with live demos",
      "Full IP ownership & clean repository handoffs",
      "Flexible scaling across product stages",
    ],
    techStack: ["Kotlin", "Next.js", "TypeScript", "Cloudflare", "GitHub Actions"],
    faqs: [
      {
        question: "Fixed-scope vs dedicated team — which fits best?",
        answer:
          "Fixed-scope works great for well-defined MVPs; dedicated teams shine when your roadmap evolves continuously post-launch.",
      },
    ],
    relatedCaseStudies: [],
    seo: {
      metaTitle: "Dedicated Android & Web Engineering Teams | AndroidWebDev",
      metaDescription:
        "Hire dedicated Kotlin, Next.js, and AI product pods with weekly sprint delivery and full IP ownership.",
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
    slug: "fintech-and-commerce",
    title: "FinTech & Banking",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "Digital wallets, KYC onboarding, real-time ledgers, and PCI-DSS-aligned mobile & web platforms engineered for trust.",
    challenges: [
      "Checkout and KYC drop-offs on congested mobile networks",
      "Strict compliance, CSP hardening, and bot/fraud abuse",
    ],
    complianceBadges: ["PCI-DSS", "SOC 2", "GDPR"],
    solutions: [
      "Offline-resilient Kotlin flows and edge-cached web storefronts",
      "Hardened APIs with Turnstile, rate limits, and HMAC verification",
    ],
    faqs: [
      {
        question: "How do you protect fintech lead and payment endpoints?",
        answer:
          "We pair Cloudflare WAF + Turnstile challenges with strict CSP headers, rate limiting, and HMAC-signed webhooks.",
      },
    ],
    relatedServices: [SERVICE_REFS[0]!, SERVICE_REFS[4]!],
    seo: {
      metaTitle: "FinTech & Banking App Development | AndroidWebDev",
      metaDescription:
        "PCI-DSS-aware Kotlin Android wallets and hardened Next.js FinTech platforms.",
      noIndex: false,
    },
  },
  {
    slug: "healthcare-and-telemedicine",
    title: "Healthcare & Telemedicine",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "HIPAA-ready telemedicine apps, patient portals, FHIR/HL7 integrations, and AI medical triage workflows.",
    challenges: [
      "Protecting PHI across mobile storage and AI chat pipelines",
      "Integrating legacy EHR systems without slowing patient intake",
    ],
    complianceBadges: ["HIPAA", "HL7 / FHIR", "BAA LLM"],
    solutions: [
      "Zero-retention BAA LLM proxies with PII redaction",
      "Encrypted Kotlin Android patient apps + Next.js clinician portals",
    ],
    faqs: [
      {
        question: "Can you integrate with existing EHR systems?",
        answer:
          "Yes — we build HL7/FHIR-compatible middleware with strict OAuth2 scopes and audit trails.",
      },
    ],
    relatedServices: [SERVICE_REFS[2]!, SERVICE_REFS[0]!],
    seo: {
      metaTitle: "Healthcare & HIPAA Telemedicine Apps | AndroidWebDev",
      metaDescription:
        "HIPAA-ready mobile apps, WebRTC consults, and compliant AI triage chatbots.",
      noIndex: false,
    },
  },
  {
    slug: "saas-and-developer-tools",
    title: "SaaS & Developer Platforms",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "High-velocity SEO silos, interactive ROI calculators, multi-tenant dashboards, and companion Android apps for SaaS teams.",
    challenges: [
      "Slow client-heavy marketing pages inflating paid CAC",
      "Engineering bottlenecks for every landing page launch",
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
          "With Sanity page-builder schemas and On-Demand ISR, new pages publish globally in under 2 seconds.",
      },
    ],
    relatedServices: [SERVICE_REFS[1]!, SERVICE_REFS[4]!],
    seo: {
      metaTitle: "SaaS Web & Android Engineering | AndroidWebDev",
      metaDescription:
        "Fast Next.js SEO silos, interactive calculators, and multi-tenant SaaS engineering.",
      noIndex: false,
    },
  },
  {
    slug: "ecommerce-and-retail",
    title: "eCommerce & Retail",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "Omnichannel mobile storefronts, instant-loading product catalogs, loyalty apps, and real-time order tracking.",
    challenges: [
      "High cart abandonment on slow mobile pages",
      "Syncing inventory, payments, and live delivery status",
    ],
    complianceBadges: ["PCI-DSS", "GDPR"],
    solutions: [
      "Sub-second Next.js storefronts with edge-cached catalogs",
      "Native Kotlin shopping & live WebSocket order tracking",
    ],
    faqs: [],
    relatedServices: [SERVICE_REFS[1]!, SERVICE_REFS[0]!],
  },
  {
    slug: "edtech-and-elearning",
    title: "EdTech & eLearning",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "Interactive LMS platforms, offline video study apps, AI tutoring copilots, and student analytics dashboards.",
    challenges: [
      "Reliable video & quiz playback on low-bandwidth mobile networks",
      "Personalizing learning paths without heavy client bloat",
    ],
    complianceBadges: ["FERPA-Ready", "GDPR"],
    solutions: [
      "Offline-capable Android learning apps with Room sync",
      "AI study assistants grounded in verified course material",
    ],
    faqs: [],
    relatedServices: [SERVICE_REFS[0]!, SERVICE_REFS[2]!],
  },
  {
    slug: "logistics-and-mobility",
    title: "Logistics & Mobility",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "Fleet management dashboards, driver Android apps, route optimization, and real-time shipment telemetry.",
    challenges: [
      "Battery-efficient GPS tracking in field Android apps",
      "Handling offline barcode scans and dispatch updates",
    ],
    complianceBadges: ["ISO-Aligned", "SOC 2"],
    solutions: [
      "WorkManager background sync + low-power location services",
      "Live dispatch consoles built with Next.js & edge WebSockets",
    ],
    faqs: [],
    relatedServices: [SERVICE_REFS[0]!, SERVICE_REFS[4]!],
  },
  {
    slug: "real-estate-proptech",
    title: "Real Estate & PropTech",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "Property marketplaces, geo-search portals, virtual tour hubs, and high-converting lead capture funnels.",
    challenges: [
      "Indexing thousands of dynamic listings cleanly for SEO",
      "Filtering map & media-heavy pages without hurting CLS/LCP",
    ],
    complianceBadges: ["GDPR"],
    solutions: [
      "Programmatic Next.js listing silos with Sanity On-Demand ISR",
      "Fast image CDNs with explicit aspect ratios for zero CLS",
    ],
    faqs: [],
    relatedServices: [SERVICE_REFS[1]!, SERVICE_REFS[3]!],
  },
  {
    slug: "media-and-ott",
    title: "Media, Social & OTT",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "Streaming Android apps, creator platforms, community feeds, and AI content recommendation engines.",
    challenges: [
      "Smooth 60fps media feeds and adaptive video playback",
      "Preventing spam/bot abuse on UGC endpoints",
    ],
    complianceBadges: ["GDPR", "DRM-Ready"],
    solutions: [
      "Jetpack Compose Media3 video players with edge caching",
      "Turnstile + rate-limited edge APIs for creator uploads",
    ],
    faqs: [],
    relatedServices: [SERVICE_REFS[0]!, SERVICE_REFS[2]!],
  },
  {
    slug: "on-demand-marketplaces",
    title: "On-Demand & FoodTech",
    _updatedAt: "2026-12-07T00:00:00Z",
    summary:
      "Hyper-local delivery apps, multi-vendor marketplaces, rider dispatch apps, and instant mobile checkout.",
    challenges: [
      "Coordinating buyer, merchant, and rider apps in real time",
      "Scaling peak-hour traffic spikes with zero downtime",
    ],
    complianceBadges: ["PCI-DSS"],
    solutions: [
      "Dedicated Kotlin consumer & driver apps sharing one edge API",
      "Cloudflare Workers serverless autoscaling at peak demand",
    ],
    faqs: [],
    relatedServices: [SERVICE_REFS[0]!, SERVICE_REFS[4]!],
  },
];

export const FALLBACK_GUIDES: ArticleData[] = [
  {
    slug: "nextjs-seo-silo-architecture",
    title: "Complete Guide to Next.js SEO Silos & On-Demand ISR",
    _updatedAt: "2026-12-07T00:00:00Z",
    publishedAt: "2026-12-07",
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
    _updatedAt: "2026-12-07T00:00:00Z",
    publishedAt: "2026-12-07",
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
    question: "Where do I edit images and media across the entire website?",
    answer:
      "Every visual asset is managed from one centralized registry in src/lib/media/registry.ts — or directly inside Sanity Studio (/studio -> Site Media Manager) with automatic CDN optimization.",
  },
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
];
