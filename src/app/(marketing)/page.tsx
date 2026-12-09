import {
  ArrowRight,
  Building2,
  Cpu,
  Globe2,
  Lock,
  Scale,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { HeroVideoShowcase } from "@/components/sections/HeroVideoShowcase";
import { JsonLd } from "@/components/seo/JsonLd";
import { AgenticAiShowcase } from "@/components/ui/AgenticAiShowcase";
import { AnimatedCounters } from "@/components/ui/AnimatedCounters";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { IndustriesScrollSection } from "@/components/ui/IndustriesScrollSection";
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

  const aiLabMedia = resolveMedia("aiLabVisual", siteMedia);
  const fintechMedia = resolveMedia("projectFintech", siteMedia);
  const healthMedia = resolveMedia("projectHealth", siteMedia);
  const commerceMedia = resolveMedia("projectCommerce", siteMedia);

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

  const visualMap: Record<string, ReturnType<typeof resolveMedia>> = {};
  industries.forEach((ind, idx) => {
    const cycle = [healthMedia, fintechMedia, commerceMedia, aiLabMedia];
    visualMap[ind.slug] = cycle[idx % cycle.length]!;
  });

  return (
    <>
      <JsonLd data={buildFaqSchema(FALLBACK_FAQS)} />

      {/* 1 & 2. Full-Bleed Hero Video + Right-to-Left Awards Marquee */}
      <HeroVideoShowcase />

      {/* 3. Staggered Waterfall Service Cards (Light Contrast Section #FFFFFF) */}
      <section
        id="services"
        className="bg-white py-24 text-slate-950 lg:py-32"
      >
        <div className="site-container">
          <div className="mb-14 max-w-3xl">
            <p className="label-uppercase text-[#0066FF]">
              Core Engineering Capabilities
            </p>
            <h2 className="heading-h2 mt-2 text-slate-950">
              Technology Services Built Around Your Business Goals
            </h2>
          </div>

          <ServicesExplorer />
        </div>
      </section>

      {/* 4. 3D Curved Arc Case Study Carousel (Dark Section) */}
      <section
        id="case-studies"
        className="border-y border-white/12 bg-black py-24 lg:py-32"
      >
        <div className="site-container">
          <PortfolioShowcase items={portfolioItems} />
        </div>
      </section>

      {/* 5. Enterprise AI Engineered Around Agentic Systems */}
      <section id="ai-lab" className="scroll-reveal bg-[#080808] py-24 lg:py-32">
        <div className="site-container">
          <AgenticAiShowcase media={aiLabMedia} />
        </div>
      </section>

      {/* 6. Split Stats Card Strip (#121212 Rounded Cards + Lower Visual Half) */}
      <section className="scroll-reveal border-y border-white/12 bg-black py-24 lg:py-28">
        <div className="site-container">
          <AnimatedCounters />
        </div>
      </section>

      {/* 7. Words From Partners (Interactive Testimonial Carousel) */}
      <section className="scroll-reveal bg-[#080808] py-24">
        <div className="site-container">
          <TestimonialCarousel items={caseStudies} />
        </div>
      </section>

      {/* 8. Building With Compliance and Risk in Mind (6 Cards) */}
      <section className="scroll-reveal border-y border-white/12 bg-black py-24 lg:py-28">
        <div className="site-container">
          <div className="mb-12 max-w-3xl">
            <p className="label-uppercase text-[#0066FF]">
              Enterprise Governance
            </p>
            <h2 className="heading-h2 mt-2 text-white">
              Building With Compliance and Risk in Mind
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMPLIANCE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/12 bg-[#121212] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#0066FF]/60"
                >
                  <div className="inline-grid h-11 w-11 place-items-center rounded-xl bg-[#0066FF]/15 text-[#4d94ff]">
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

      {/* 9. Dual-Row 140x90 Tech Partner Marquee + Tech Stack Tabs */}
      <section className="scroll-reveal bg-[#080808] py-24 lg:py-28">
        <div className="site-container">
          <p className="label-uppercase text-[#0066FF]">
            Technology Ecosystem
          </p>
          <h2 className="heading-h2 mt-2 mb-10 text-white">
            Modern Platforms That Power Innovation
          </h2>

          <div className="mb-12 space-y-4">
            <MarqueeRibbon items={TECH_MARQUEE_TOP} variant="tiles" />
            <MarqueeRibbon items={TECH_MARQUEE_BOTTOM} reverse variant="tiles" />
          </div>

          <TechTabs />
        </div>
      </section>

      {/* 10. Scroll-Linked Sticky Industries Section */}
      <section
        id="industries"
        className="border-y border-white/12 bg-black py-24 lg:py-32"
      >
        <div className="site-container">
          <IndustriesScrollSection
            industries={industries}
            visualMap={visualMap}
          />
        </div>
      </section>

      {/* 11. Programmatic Cost Guides + 5-Step Interactive Calculator */}
      <section id="cost-guides" className="scroll-reveal bg-[#080808] py-24 lg:py-28">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="label-uppercase text-[#0066FF]">
              2027 Cost Guides &amp; Engineering Insights
            </p>
            <h2 className="heading-h2 mt-2 text-white">
              Transparent MVP, Mid-Market &amp; Enterprise benchmarks
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {costGuides.map((cg) => (
              <Link
                key={cg.slug}
                href={`/cost-to-build/${cg.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-[#121212] p-6 transition hover:-translate-y-1 hover:border-[#0066FF]/60"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#0066FF]/35 bg-[#0066FF]/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#7ab3ff]">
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
                className="rounded-2xl border border-white/12 bg-[#121212] p-5 transition hover:border-[#0066FF]/50"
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
                className="rounded-2xl border border-white/12 bg-[#121212] p-5 transition hover:border-[#0066FF]/50"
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
                <p className="label-uppercase text-[#0066FF]">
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

      {/* 12. Frequently Asked Questions */}
      <section
        id="faq"
        className="scroll-reveal border-t border-white/12 bg-black py-24"
      >
        <div className="mx-auto w-full max-w-4xl px-6">
          <div className="mb-8">
            <p className="label-uppercase text-[#0066FF]">FAQ</p>
            <h2 className="heading-h2 mt-2 text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={FALLBACK_FAQS} />
        </div>
      </section>

      {/* 13. Global Consultation & Lead Capture */}
      <section id="contact" className="bg-[#080808] py-24 pb-28">
        <div className="site-container">
          <div className="grid gap-10 rounded-3xl border border-white/15 bg-[#121212] p-6 shadow-2xl sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="label-uppercase text-[#0066FF]">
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
