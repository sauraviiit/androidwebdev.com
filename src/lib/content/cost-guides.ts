import {
  DEFAULT_AUTHOR,
  FALLBACK_CASE_STUDIES,
  FALLBACK_SERVICES,
  type AuthorProfile,
  type CaseStudySummaryRef,
  type FaqItem,
  type SeoFields,
  type ServiceSummaryRef,
} from "./fallback";

export interface CostTierRow {
  tierName: "MVP" | "Mid-Market" | "Enterprise";
  timeline: string;
  teamSize: string;
  budgetRange: string;
  bestFor?: string;
}

export interface FeatureMatrixRow {
  capability: string;
  coreScope: string;
  advancedAiScope: string;
  recommendedStack: string;
  recommendedServiceSlug?: string;
}

export interface GuideSectionBlock {
  heading: string;
  level: "h2" | "h3";
  paragraphs: string[];
}

export interface CostGuideData {
  slug: string;
  title: string;
  _updatedAt: string;
  publishedAt: string;
  readTime: string;
  funnelStage: "cost-intent" | "tech-comparison" | "solution-compliance";
  targetKeyword: string;
  h1Headline: string;
  quickAnswerSummary: string;
  costTable: CostTierRow[];
  featureMatrix: FeatureMatrixRow[];
  sections: GuideSectionBlock[];
  midPageCta: {
    headline: string;
    subcopy: string;
    buttonLabel: string;
    href: string;
  };
  author: AuthorProfile;
  faqs: FaqItem[];
  relatedCaseStudy?: CaseStudySummaryRef;
  ctaService?: ServiceSummaryRef;
  seo?: SeoFields;
}

const CS_REF: CaseStudySummaryRef = {
  slug: FALLBACK_CASE_STUDIES[0]!.slug,
  title: FALLBACK_CASE_STUDIES[0]!.title,
  clientName: FALLBACK_CASE_STUDIES[0]!.clientName,
  roiMetrics: FALLBACK_CASE_STUDIES[0]!.roiMetrics,
};

const SERVICE_REFS: ServiceSummaryRef[] = FALLBACK_SERVICES.map((s) => ({
  slug: s.slug,
  title: s.title,
  hero: s.hero,
}));

export const FALLBACK_COST_GUIDES: CostGuideData[] = [
  {
    slug: "fintech-telemedicine-app-2027",
    title: "Cost to Build a FinTech / Telemedicine App in 2027",
    _updatedAt: "2026-12-07T00:00:00Z",
    publishedAt: "2026-12-07",
    readTime: "7 min read",
    funnelStage: "cost-intent",
    targetKeyword: "How much does it cost to build a FinTech or Telemedicine app",
    h1Headline: "Cost to Build a FinTech / Telemedicine App in 2027",
    quickAnswerSummary:
      "Building a compliant FinTech or Telemedicine app in 2027 costs $24,000–$42,000 for a single-platform MVP, $55,000–$110,000 for a Mid-Market Android + Web launch, and $140,000+ for multi-region Enterprise platforms with HIPAA/PCI-DSS audits and AI triage.",
    costTable: [
      {
        tierName: "MVP",
        timeline: "6–9 Weeks",
        teamSize: "2 Engineers + 1 UI Designer",
        budgetRange: "$24,000 – $42,000",
        bestFor: "Seed-stage validation & initial compliance pilot",
      },
      {
        tierName: "Mid-Market",
        timeline: "12–16 Weeks",
        teamSize: "4 Engineers + QA + Designer",
        budgetRange: "$55,000 – $110,000",
        bestFor: "Android + Next.js web portal with KYC / Telehealth video",
      },
      {
        tierName: "Enterprise",
        timeline: "20–28 Weeks",
        teamSize: "6+ Engineers + Security Architect",
        budgetRange: "$140,000 – $260,000+",
        bestFor: "Multi-region HIPAA/PCI-DSS, EHR/Core Banking & AI triage",
      },
    ],
    featureMatrix: [
      {
        capability: "Client App & Web Portal",
        coreScope: "Kotlin Compose Android app + Next.js onboarding",
        advancedAiScope: "Biometric passkeys, offline Room sync & AI intake",
        recommendedStack: "Kotlin, Jetpack Compose, Next.js App Router",
        recommendedServiceSlug: "android-app-development",
      },
      {
        capability: "Compliance & Security Layer",
        coreScope: "JWT auth, encrypted PII, Cloudflare WAF + CSP",
        advancedAiScope: "Audit logs, PCI-DSS tokenization, HIPAA BAA cloud",
        recommendedStack: "Cloudflare Workers, KMS, Turnstile",
        recommendedServiceSlug: "edge-apis-and-cloud",
      },
      {
        capability: "Real-Time Workflows & CMS",
        coreScope: "Patient/customer dashboard & Sanity education hub",
        advancedAiScope: "WebRTC video consults + RAG clinical/risk copilot",
        recommendedStack: "Next.js RSC, Sanity ISR, WebRTC",
        recommendedServiceSlug: "nextjs-web-platforms",
      },
    ],
    sections: [
      {
        heading: "What Drives FinTech & Telemedicine App Budgets in 2027",
        level: "h2",
        paragraphs: [
          "Compliance boundaries—not UI screens—are the single largest budget multiplier. Integrating HIPAA-compliant encrypted storage or PCI-DSS Level 1 payment tokenization adds 20–30% engineering and QA overhead over consumer apps.",
          "Shipping a native Kotlin Android client alongside an RSC-first Next.js admin/patient portal lets teams share typed API contracts while avoiding cross-platform performance compromises.",
        ],
      },
      {
        heading: "MVP vs. Mid-Market Architecture Breakdown",
        level: "h3",
        paragraphs: [
          "An MVP prioritizes one core workflow—either KYC + instant ledger transfers or appointment booking + video consults—with automated Play Integrity checks and strict CSP headers from day one.",
          "Mid-Market releases introduce role-based staff portals, Sanity-powered SEO education hubs, and automated webhook pipelines.",
        ],
      },
      {
        heading: "How to Reduce Total Cost of Ownership by 30%",
        level: "h2",
        paragraphs: [
          "Start with modular domain boundaries: isolate PII/PHI services behind edge-verified APIs, use Sanity On-Demand ISR for all public acquisition pages, and enforce Lighthouse + TypeScript gates in CI so regressions never reach production.",
        ],
      },
    ],
    midPageCta: {
      headline: "Calculate Your Exact App Cost",
      subcopy:
        "Configure Android + Next.js screens, compliance scope, and Sanity CMS in 30 seconds.",
      buttonLabel: "Open Interactive Cost Estimator",
      href: "/#estimator",
    },
    author: DEFAULT_AUTHOR,
    faqs: [
      {
        question: "Can we launch Android first and add iOS/Web later?",
        answer:
          "Yes — pairing a native Kotlin Android app with a responsive Next.js web app covers mobile and desktop users from day one while keeping a shared REST/edge backend.",
      },
      {
        question: "How much does HIPAA or PCI-DSS compliance add?",
        answer:
          "Expect an additional $8,000–$25,000 depending on audit logging, encryption key management, BAA cloud vendors, and third-party penetration testing.",
      },
    ],
    relatedCaseStudy: CS_REF,
    ctaService: SERVICE_REFS[0],
    seo: {
      metaTitle: "Cost to Build a FinTech / Telemedicine App in 2027",
      metaDescription:
        "2027 pricing breakdown for MVP, Mid-Market & Enterprise FinTech and Telemedicine apps: timelines, team size, compliance & tech stack.",
      noIndex: false,
    },
  },
  {
    slug: "nextjs-vs-wordpress-enterprise-saas",
    title: "Next.js vs WordPress for Enterprise SaaS Platforms",
    _updatedAt: "2026-12-07T00:00:00Z",
    publishedAt: "2026-12-07",
    readTime: "6 min read",
    funnelStage: "tech-comparison",
    targetKeyword: "Next.js vs WordPress for Enterprise SaaS Platforms",
    h1Headline: "Next.js vs WordPress for Enterprise SaaS Platforms (2027)",
    quickAnswerSummary:
      "For Enterprise SaaS in 2027, Next.js App Router with Sanity CMS costs $22,000–$65,000 to launch but cuts hosting, plugin maintenance, and paid CAC through sub-1.5s LCP, 99 Lighthouse scores, and zero PHP/plugin security patching compared to enterprise WordPress.",
    costTable: [
      {
        tierName: "MVP",
        timeline: "4–6 Weeks",
        teamSize: "2 Engineers + 1 Designer",
        budgetRange: "$16,000 – $28,000",
        bestFor: "High-speed SaaS marketing site + Sanity CMS",
      },
      {
        tierName: "Mid-Market",
        timeline: "8–12 Weeks",
        teamSize: "3 Engineers + SEO Architect",
        budgetRange: "$35,000 – $65,000",
        bestFor: "Programmatic SEO silos, ROI calculators & CRM sync",
      },
      {
        tierName: "Enterprise",
        timeline: "14–20 Weeks",
        teamSize: "5 Engineers + DevSecOps",
        budgetRange: "$75,000 – $150,000",
        bestFor: "Multi-region edge ISR, SSO studio & custom integrations",
      },
    ],
    featureMatrix: [
      {
        capability: "Core Web Vitals & SEO Speed",
        coreScope: "RSC-first Next.js + static edge HTML",
        advancedAiScope: "On-Demand ISR (<2s) + programmatic /api/og cards",
        recommendedStack: "Next.js 16, Tailwind CSS, Cloudflare Workers",
        recommendedServiceSlug: "nextjs-web-platforms",
      },
      {
        capability: "Content & Editorial Workflow",
        coreScope: "Structured Sanity schemas with live validation",
        advancedAiScope: "AI content briefs, HMAC webhooks & CMS redirects",
        recommendedStack: "Sanity.io, GROQ, React.cache()",
        recommendedServiceSlug: "nextjs-web-platforms",
      },
      {
        capability: "Security & Maintenance",
        coreScope: "Zero database/plugin attack surface at edge",
        advancedAiScope: "Strict CSP, Turnstile WAF & automated Lighthouse CI",
        recommendedStack: "Cloudflare WAF, Turnstile, GitHub Actions",
        recommendedServiceSlug: "edge-apis-and-cloud",
      },
    ],
    sections: [
      {
        heading: "Why Enterprise SaaS Teams Migrate Off WordPress",
        level: "h2",
        paragraphs: [
          "WordPress scales poorly when marketing needs interactive cost calculators, strict CSP headers, and sub-1.8s mobile LCP across dozens of programmatic SEO landing pages.",
          "Plugin conflicts and PHP origin TTFB quietly degrade Core Web Vitals and increase paid acquisition costs.",
        ],
      },
      {
        heading: "3-Year Total Cost of Ownership Comparison",
        level: "h3",
        paragraphs: [
          "While initial WordPress themes appear cheaper, ongoing DevOps patching, managed VIP hosting, and slow engineering iteration make Next.js + Sanity + Cloudflare Workers significantly cheaper over 24–36 months.",
        ],
      },
    ],
    midPageCta: {
      headline: "Calculate Your Exact App Cost",
      subcopy:
        "See timeline and budget for migrating your SaaS site to Next.js + Sanity CMS.",
      buttonLabel: "Estimate Your Next.js Migration",
      href: "/#estimator",
    },
    author: DEFAULT_AUTHOR,
    faqs: [
      {
        question: "Can marketing edit pages without developers in Next.js?",
        answer:
          "Yes — with Sanity Studio embedded at /studio and On-Demand ISR webhooks, marketing teams publish new SEO pages and redirects in under 2 seconds.",
      },
    ],
    relatedCaseStudy: CS_REF,
    ctaService: SERVICE_REFS[1],
    seo: {
      metaTitle: "Next.js vs WordPress for Enterprise SaaS (2027 Cost)",
      metaDescription:
        "Compare Next.js + Sanity CMS vs WordPress for Enterprise SaaS: 3-year TCO, Core Web Vitals, security, and SEO silos.",
      noIndex: false,
    },
  },
  {
    slug: "hipaa-compliant-ai-medical-chatbot",
    title: "Building a HIPAA-Compliant AI Medical Chatbot",
    _updatedAt: "2026-12-07T00:00:00Z",
    publishedAt: "2026-12-07",
    readTime: "8 min read",
    funnelStage: "solution-compliance",
    targetKeyword: "Building a HIPAA-Compliant AI Medical Chatbot",
    h1Headline: "Building a HIPAA-Compliant AI Medical Chatbot (2027 Guide)",
    quickAnswerSummary:
      "A HIPAA-compliant AI medical chatbot costs $30,000–$55,000 for a scoped patient-triage MVP and $75,000–$160,000+ for EHR-integrated Mid-Market/Enterprise deployments, requiring BAA-signed LLM endpoints, zero-retention logging, PII redaction, and role-audited Android/Web clients.",
    costTable: [
      {
        tierName: "MVP",
        timeline: "7–10 Weeks",
        teamSize: "2 Full-Stack/AI + 1 Security Lead",
        budgetRange: "$30,000 – $55,000",
        bestFor: "Scoped symptom FAQ & appointment routing with BAA LLM",
      },
      {
        tierName: "Mid-Market",
        timeline: "12–18 Weeks",
        teamSize: "4 Engineers + Compliance QA",
        budgetRange: "$75,000 – $125,000",
        bestFor: "Android + Web patient portal, RAG clinical docs & audit trail",
      },
      {
        tierName: "Enterprise",
        timeline: "20–26 Weeks",
        teamSize: "6+ Engineers + Healthcare Architect",
        budgetRange: "$150,000 – $280,000+",
        bestFor: "HL7/FHIR EHR sync, clinician escalation & SOC 2 + HIPAA",
      },
    ],
    featureMatrix: [
      {
        capability: "HIPAA LLM & Guardrails",
        coreScope: "BAA-covered inference + PII redaction middleware",
        advancedAiScope: "Citation-grounded clinical RAG + hallucination guardrails",
        recommendedStack: "Enterprise BAA LLM API, Edge Middleware",
        recommendedServiceSlug: "edge-apis-and-cloud",
      },
      {
        capability: "Patient Mobile & Web UI",
        coreScope: "Next.js RSC intake + Turnstile rate-limited API",
        advancedAiScope: "Native Kotlin Android triage + encrypted push alerts",
        recommendedStack: "Kotlin, Jetpack Compose, Next.js App Router",
        recommendedServiceSlug: "android-app-development",
      },
      {
        capability: "Audit & Content Governance",
        coreScope: "Immutable access logs & clinician disclaimer gates",
        advancedAiScope: "Sanity-managed approved medical knowledge base",
        recommendedStack: "Sanity CMS, KMS Encryption, Cloudflare WAF",
        recommendedServiceSlug: "nextjs-web-platforms",
      },
    ],
    sections: [
      {
        heading: "Non-Negotiable HIPAA Guardrails for AI Medical Chatbots",
        level: "h2",
        paragraphs: [
          "Standard consumer LLM APIs violate HIPAA unless covered by a signed Business Associate Agreement (BAA) with zero prompt retention.",
          "Every user message must pass through a PII-scrubbing edge proxy before inference, with encrypted audit logs and deterministic escalation to human clinicians for red-flag symptoms.",
        ],
      },
      {
        heading: "EHR Integration & Android Patient App Considerations",
        level: "h3",
        paragraphs: [
          "Connecting FHIR/HL7 endpoints safely requires strict OAuth2 scopes, Play Integrity attestation on Android devices, and hardware-backed keystore encryption.",
        ],
      },
    ],
    midPageCta: {
      headline: "Calculate Your Exact App Cost",
      subcopy:
        "Estimate your HIPAA-compliant AI chatbot & mobile portal architecture budget.",
      buttonLabel: "Estimate Your AI Compliance Build",
      href: "/#estimator",
    },
    author: DEFAULT_AUTHOR,
    faqs: [
      {
        question: "Can we use public OpenAI/Gemini consumer endpoints for HIPAA?",
        answer:
          "No — HIPAA requires enterprise BAA-covered endpoints (such as Vertex AI or Azure OpenAI under a signed BAA) with zero data retention enabled.",
      },
    ],
    relatedCaseStudy: CS_REF,
    ctaService: SERVICE_REFS[2],
    seo: {
      metaTitle: "Build a HIPAA-Compliant AI Medical Chatbot (2027 Cost)",
      metaDescription:
        "Architecture, BAA LLM guardrails, FHIR/HL7 integration, and realistic 2027 budgets for HIPAA-compliant AI medical chatbots.",
      noIndex: false,
    },
  },
];
