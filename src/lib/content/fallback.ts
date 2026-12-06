export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  stack: string[];
  faqs: FaqItem[];
}

export interface IndustryItem {
  slug: string;
  title: string;
  summary: string;
  challenges: string[];
  solutions: string[];
}

export interface CaseStudyItem {
  slug: string;
  title: string;
  clientType: string;
  outcome: string;
  summary: string;
  metrics: { label: string; value: string }[];
  stack: string[];
}

export interface BlogPostItem {
  slug: string;
  title: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export const FALLBACK_SERVICES: ServiceItem[] = [
  {
    slug: "android-app-development",
    title: "Native Android App Development",
    tagline: "Kotlin, Jetpack Compose & Play Store delivery",
    summary:
      "Modular, offline-capable Android applications built with Kotlin, Jetpack Compose, Material 3, and automated Play Console release pipelines.",
    deliverables: [
      "Clean MVVM / MVI architecture with Hilt DI",
      "Offline-first Room & DataStore persistence",
      "60fps Jetpack Compose UI with Material 3 theming",
      "Play Store release, Crashlytics & baseline profiles",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Coroutines & Flow", "Room", "Hilt", "Firebase"],
    faqs: [
      {
        question: "How long does an Android MVP take to ship?",
        answer:
          "A focused Android MVP with core user flows, auth, and API integration typically ships in 4 to 8 weeks with weekly testable APK builds.",
      },
      {
        question: "Do you handle Play Store submission and compliance?",
        answer:
          "Yes — we configure signing keys, Play Integrity, privacy disclosures, staged rollouts, and crash monitoring.",
      },
    ],
  },
  {
    slug: "nextjs-web-platforms",
    title: "Next.js Web Platforms & SEO Architecture",
    tagline: "App Router, RSC, Core Web Vitals 95+",
    summary:
      "Conversion-focused web platforms engineered on Next.js App Router with React Server Components, On-Demand ISR, and strict Core Web Vitals budgets.",
    deliverables: [
      "React Server Components with minimal client JS",
      "Headless Sanity CMS with <2s On-Demand ISR",
      "Programmatic SEO silos & JSON-LD schema",
      "LCP < 1.8s, INP < 100ms, CLS < 0.05",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "Cloudflare Workers"],
    faqs: [
      {
        question: "Why Next.js App Router with On-Demand ISR?",
        answer:
          "Static pages load from the global edge in milliseconds while Sanity webhooks instantly refresh updated pages without a full site rebuild.",
      },
    ],
  },
  {
    slug: "edge-apis-and-cloud",
    title: "Edge APIs & Cloud Infrastructure",
    tagline: "Cloudflare Workers, Auth & Zero-Trust Security",
    summary:
      "Low-latency REST & GraphQL backends, webhook verification, Turnstile bot protection, and automated CI/CD pipelines.",
    deliverables: [
      "Edge-first API routes with rate limiting",
      "HMAC-verified CMS & payment webhooks",
      "CSP, HSTS & Cloudflare WAF hardening",
      "GitHub Actions typecheck, lint & Lighthouse gates",
    ],
    stack: ["Cloudflare Workers", "Node.js", "PostgreSQL", "Turnstile", "GitHub Actions"],
    faqs: [
      {
        question: "Can our Android app and Web platform share one backend?",
        answer:
          "Yes. We design unified typed APIs and authentication flows shared cleanly across Android, web, and internal dashboards.",
      },
    ],
  },
];

export const FALLBACK_INDUSTRIES: IndustryItem[] = [
  {
    slug: "saas-and-developer-tools",
    title: "SaaS & Developer Platforms",
    summary:
      "High-velocity marketing sites, interactive calculators, and companion Android apps for B2B SaaS teams.",
    challenges: [
      "Slow, bloated marketing pages hurting paid CAC",
      "Engineering bottlenecks for every copy or landing page tweak",
    ],
    solutions: [
      "Sub-second Next.js App Router pages backed by Sanity CMS",
      "Interactive ROI calculators and Turnstile-protected lead capture",
    ],
  },
  {
    slug: "fintech-and-commerce",
    title: "Fintech & Mobile Commerce",
    summary:
      "Secure, low-latency Android checkout experiences and compliant web dashboards built for trust.",
    challenges: [
      "Drop-offs on slow mobile networks",
      "Strict security headers, CSP, and bot-abuse protection",
    ],
    solutions: [
      "Offline-resilient Kotlin flows and edge-cached web storefronts",
      "Hardened APIs with Turnstile, rate limits, and HMAC verification",
    ],
  },
];

export const FALLBACK_CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "edge-first-mobile-web-replatform",
    title: "Edge-First Replatform for Mobile & Web",
    clientType: "B2B SaaS Product",
    outcome: "LCP dropped from 3.9s to 1.1s while editorial publishing sped up 10x.",
    summary:
      "Replaced a legacy monolith with Next.js App Router on Cloudflare Workers, Sanity On-Demand ISR, and a companion Kotlin Android app.",
    metrics: [
      { label: "Mobile Lighthouse", value: "98 / 100" },
      { label: "LCP (P75)", value: "1.1s" },
      { label: "Publish-to-Live", value: "< 2s" },
    ],
    stack: ["Next.js", "TypeScript", "Sanity.io", "Cloudflare Workers", "Kotlin"],
  },
];

export const FALLBACK_POSTS: BlogPostItem[] = [
  {
    slug: "rsc-first-nextjs-on-cloudflare",
    title: "RSC-First Next.js Architecture on Cloudflare Workers",
    publishedAt: "2026-12-06",
    readTime: "4 min read",
    excerpt:
      "How keeping 'use client' on leaf components and pairing Sanity webhooks with On-Demand ISR keeps Lighthouse at 99.",
    body: [
      "Defaulting every route and layout to React Server Components eliminates unnecessary hydration JavaScript from marketing pages.",
      "Only genuine interactive leaves—such as lead forms, calculators, and mobile navigation drawers—need 'use client'.",
      "Combined with Cloudflare's global network via @opennextjs/cloudflare and HMAC-verified Sanity revalidation webhooks, teams get static speed with instant content updates.",
    ],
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
    question: "Can we deploy both Android and Web workflows together?",
    answer:
      "Yes — we architect shared TypeScript/REST contracts, unified auth, and CI/CD pipelines so mobile and web releases stay in sync.",
  },
];
