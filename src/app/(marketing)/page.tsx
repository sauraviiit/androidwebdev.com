import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Cpu,
  Globe2,
  Lock,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { AgenticAiShowcase } from "@/components/ui/AgenticAiShowcase";
import { AnimatedCounters } from "@/components/ui/AnimatedCounters";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";
import { LeadForm } from "@/components/ui/LeadForm";
import { MarqueeRibbon } from "@/components/ui/MarqueeRibbon";
import {
  PortfolioShowcase,
  type PortfolioItem,
} from "@/components/ui/PortfolioShowcase";
import { ServicesExplorer } from "@/components/ui/ServicesExplorer";
import { TechTabs } from "@/components/ui/TechTabs";
import { TestimonialCarousel } from "@/components/ui/TestimonialCarousel";
import { FALLBACK_FAQS } from "@/lib/content/fallback";
import { resolveMedia } from "@/lib/media/registry";
import { buildFaqSchema } from "@/lib/seo/schema";
import {
  getCaseStudies,
  getCostGuides,
  getGuides,
  getIndustries,
  getPosts,
  getSiteMedia,
} from "@/sanity/lib/queries";

export const revalidate = false;

const HERO_MARQUEE_ITEMS = [
  "Native Android (Kotlin & Jetpack Compose)",
  "Next.js 16 App Router & RSC",
  "Cloudflare Workers Edge Runtime",
  "HIPAA & PCI-DSS Ready Architecture",
  "Sanity CMS + <2s On-Demand ISR",
  "95+ Mobile Lighthouse Budget",
  "Turnstile WAF & Zero-Trust APIs",
];

const TECH_MARQUEE_TOP = [
  "Kotlin",
  "Jetpack Compose",
  "Next.js 16",
  "TypeScript Strict",
  "Tailwind CSS",
  "React Server Components",
  "Radix UI",
  "Sanity.io",
];

const TECH_MARQUEE_BOTTOM = [
  "Cloudflare Workers",
  "Cloudflare Turnstile",
  "PostgreSQL",
  "WebRTC",
  "BAA LLM Endpoints",
  "GitHub Actions CI",
  "Lighthouse CI",
  "Material 3",
];

const COMPLIANCE_PILLARS = [
  {
    icon: Lock,
    title: "Data Privacy & Protection",
    desc: "GDPR & CCPA consent architecture, encryption at rest/transit, and minimal PII retention.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Risk Management",
    desc: "ISO-aligned SDLC controls, zero-trust API access, and automated dependency audits.",
  },
  {
    icon: Cpu,
    title: "AI & Technology-Specific Regulations",
    desc: "BAA-signed LLM routing, PII scrubbing middleware, and human-in-the-loop guardrails.",
  },
  {
    icon: Building2,
    title: "Industry-Specific Standards",
    desc: "HIPAA-ready healthcare flows, HL7/FHIR integration, and PCI-DSS payment isolation.",
  },
  {
    icon: Scale,
    title: "Global & Regulatory Frameworks",
    desc: "SOC 2 audit trails, immutable webhook logs, and role-based access governance.",
  },
  {
    icon: Globe2,
    title: "Compliance for Cloud & SaaS",
    desc: "Strict CSP, HSTS preload, Cloudflare WAF + Turnstile bot protection, and edge caching.",
  },
];

export default async function HomePage() {
  const [industries, caseStudies, costGuides, guides, posts, siteMedia] =
    await Promise.all([
      getIndustries(),
      getCaseStudies(),
      getCostGuides(),
      getGuides(),
      getPosts(),
      getSiteMedia(),
    ]);

  const heroMedia = resolveMedia("heroShowcase", siteMedia);
  const aiLabMedia = resolveMedia("aiLabVisual", siteMedia);

  const portfolioItems: PortfolioItem[] = caseStudies.map((cs, index) => {
    const fallbackKeys = [
      "projectFintech",
      "projectHealth",
      "projectCommerce",
    ] as const;
    const key = cs.mediaKey ?? fallbackKeys[index % fallbackKeys.length]!;
    return {
      ...cs,
      resolvedMedia: resolveMedia(key, siteMedia),
    };
  });

  return (
    <>
      <JsonLd data={buildFaqSchema(FALLBACK_FAQS)} />

      {/* 1. Full-Bleed Cinematic Hero */}
      <section className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-black">
        <Image
          src={heroMedia.src}
          alt={heroMedia.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="max-w-2xl">
            <div className="shimmer-badge mb-5 inline-flex items-center gap-2 rounded-full border border-[#146ef5]/40 px-4 py-1.5 text-xs font-semibold text-blue-100">
              <span className="h-2 w-2 rounded-full bg-[#146ef5]" />
              Enterprise Mobile, Web &amp; AI Engineering
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              Engineering the Next Generation of Digital Systems with AI
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              AndroidWebDev engineers secure, scalable systems by combining
              native mobile architecture, Next.js edge platforms, and
              production AI—helping organizations move from strategy to reliable
              software.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <GlobalCtaDrawer
                label="Consult Our Strategy Team ↗"
                className="group inline-flex items-center gap-2 rounded-full bg-[#146ef5] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-600/30 transition hover:bg-blue-600"
              />
              <Link
                href="/cost-calculator"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/50 hover:bg-white/10"
              >
                Estimate App Cost{" "}
                <ArrowUpRight className="arrow-move h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Bottom Infinite Marquee Ribbon */}
      <section className="border-y border-white/10 bg-[#05080f] py-4">
        <MarqueeRibbon items={HERO_MARQUEE_ITEMS} />
      </section>

      {/* 2. Interactive Technology Services Explorer */}
      <section id="services" className="scroll-reveal bg-black py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
              Core Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Technology Services Built Around Your Business Goals
            </h2>
          </div>
          <ServicesExplorer />
        </div>
      </section>

      {/* 3. Featured Portfolio / Case Studies Carousel */}
      <section
        id="case-studies"
        className="scroll-reveal border-y border-white/10 bg-[#070a10] py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <PortfolioShowcase items={portfolioItems} />
        </div>
      </section>

      {/* 4. Enterprise AI Engineered Around Agentic Systems */}
      <section id="ai-lab" className="scroll-reveal bg-black py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <AgenticAiShowcase media={aiLabMedia} />
        </div>
      </section>

      {/* 5. Words From Partners (Interactive Testimonial Carousel) */}
      <section className="scroll-reveal border-y border-white/10 bg-[#070a10] py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <TestimonialCarousel items={caseStudies} />
        </div>
      </section>

      {/* 6. Animated Count-Up Metrics */}
      <section className="scroll-reveal bg-black py-16">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <AnimatedCounters />
        </div>
      </section>

      {/* 7. Building With Compliance and Risk in Mind (6 Cards) */}
      <section className="scroll-reveal border-y border-white/10 bg-[#070a10] py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="mb-10 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
              Enterprise Governance
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Building With Compliance and Risk in Mind
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMPLIANCE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0a0e17] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#146ef5]/50"
                >
                  <div className="inline-grid h-10 w-10 place-items-center rounded-xl bg-[#146ef5]/15 text-[#4d94ff]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Strategic Alliances / Dual-Row Opposite Marquee + Tech Stack Tabs */}
      <section className="scroll-reveal bg-black py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
            Technology Ecosystem
          </p>
          <h2 className="mt-2 mb-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Modern Platforms That Power Innovation
          </h2>

          <div className="mb-10 space-y-3">
            <MarqueeRibbon items={TECH_MARQUEE_TOP} />
            <MarqueeRibbon items={TECH_MARQUEE_BOTTOM} reverse />
          </div>

          <TechTabs />
        </div>
      </section>

      {/* 9. Sticky-Left + 21-Sector Grid (Solving Complex Challenges Across Every Major Sector) */}
      <section
        id="industries"
        className="scroll-reveal border-y border-white/10 bg-[#070a10] py-20"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
                21 Industry Verticals
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Solving Complex Challenges Across Every Major Sector
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Select any industry sector to explore regulatory compliance,
                mobile/web bottlenecks, and recommended software architectures.
              </p>
              <Link
                href="/cost-calculator"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#146ef5] px-6 py-3 text-xs font-semibold text-white transition hover:bg-blue-600"
              >
                Scope Your Industry Build{" "}
                <ArrowRight className="arrow-move h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0a0e17] p-5 transition duration-200 hover:-translate-y-1 hover:border-[#146ef5]/65"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-white group-hover:text-[#4d94ff]">
                      {industry.title}
                    </h3>
                    <ArrowUpRight className="arrow-move h-4 w-4 text-slate-500 group-hover:text-[#4d94ff]" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-slate-400">
                    {industry.summary}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {industry.complianceBadges.slice(0, 2).map((badge) => (
                    <span
                      key={badge}
                      className="rounded border border-[#146ef5]/30 bg-[#146ef5]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#7ab3ff]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Programmatic Cost Guides + 5-Step Interactive Calculator */}
      <section id="cost-guides" className="scroll-reveal bg-black py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
              2027 Cost Guides &amp; Engineering Insights
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Transparent MVP, Mid-Market &amp; Enterprise benchmarks
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {costGuides.map((cg) => (
              <Link
                key={cg.slug}
                href={`/cost-to-build/${cg.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0a0e17] p-6 transition hover:-translate-y-1 hover:border-[#146ef5]/60"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#146ef5]/30 bg-[#146ef5]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#7ab3ff]">
                    {cg.funnelStage.replace("-", " ")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {cg.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {cg.quickAnswerSummary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="font-semibold text-[#4d94ff]">
                    {cg.costTable[0]?.budgetRange || "View Tiers"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                    Read Guide <ArrowRight className="arrow-move h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div id="guides" className="mt-6 grid gap-4 md:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="rounded-2xl border border-white/10 bg-[#0a0e17] p-5 transition hover:border-[#146ef5]/50"
              >
                <span className="font-mono text-xs text-[#4d94ff]">
                  Technical Guide &middot; {guide.readTime}
                </span>
                <h3 className="mt-1 font-bold text-white">{guide.title}</h3>
                <p className="mt-1.5 text-xs text-slate-300">{guide.excerpt}</p>
              </Link>
            ))}
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-2xl border border-white/10 bg-[#0a0e17] p-5 transition hover:border-[#146ef5]/50"
              >
                <span className="font-mono text-xs text-slate-400">
                  Engineering Blog &middot; {post.readTime}
                </span>
                <h3 className="mt-1 font-bold text-white">{post.title}</h3>
                <p className="mt-1.5 text-xs text-slate-300">{post.excerpt}</p>
              </Link>
            ))}
          </div>

          <div id="estimator" className="mt-16">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
                  5-Step Cost Calculator
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                  Calculate your Android, Web, SaaS, or AI Agent build cost
                </h2>
              </div>
              <Link
                href="/cost-calculator"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#4d94ff] hover:text-white"
              >
                Open Fullscreen Calculator{" "}
                <ArrowRight className="arrow-move h-4 w-4" />
              </Link>
            </div>
            <CostCalculatorWidget compact syncUrl={false} />
          </div>
        </div>
      </section>

      {/* 11. Frequently Asked Questions */}
      <section
        id="faq"
        className="scroll-reveal border-t border-white/10 bg-[#070a10] py-20"
      >
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={FALLBACK_FAQS} />
        </div>
      </section>

      {/* 12. Global Consultation & Lead Capture */}
      <section id="contact" className="bg-black py-20 pb-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 rounded-3xl border border-white/15 bg-[#0a0e17] p-6 shadow-2xl sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
                Start Your Build
              </p>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Ready to launch on Android, Web &amp; AI?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Share your scope and target budget tier. You&rsquo;ll get an
                architect response and instant 15-minute Cal.com discovery call
                booking.
              </p>
            </div>
            <div className="lg:col-span-7">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
