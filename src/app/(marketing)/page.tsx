import {
  ArrowRight,
  Bot,
  Cloud,
  Layers,
  Palette,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";
import { LeadForm } from "@/components/ui/LeadForm";
import {
  PortfolioShowcase,
  type PortfolioItem,
} from "@/components/ui/PortfolioShowcase";
import { TechTabs } from "@/components/ui/TechTabs";
import { FALLBACK_FAQS } from "@/lib/content/fallback";
import { resolveMedia } from "@/lib/media/registry";
import { buildFaqSchema } from "@/lib/seo/schema";
import {
  getCaseStudies,
  getCostGuides,
  getGuides,
  getIndustries,
  getPosts,
  getServices,
  getSiteMedia,
} from "@/sanity/lib/queries";

export const revalidate = false;

const SERVICE_ICONS = [
  Smartphone,
  Layers,
  Bot,
  Palette,
  Cloud,
  Users,
];

const ENGINEERING_STANDARDS = [
  "ISO-Aligned Security",
  "HIPAA-Ready AI",
  "PCI-DSS Architecture",
  "SOC 2 Access Controls",
  "95+ Core Web Vitals",
  "100% IP Ownership",
];

export default async function HomePage() {
  const [
    services,
    industries,
    caseStudies,
    costGuides,
    guides,
    posts,
    siteMedia,
  ] = await Promise.all([
    getServices(),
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

      {/* Enterprise Hero Section */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#3ddc84]" />
              Digital Product, Mobile &amp; AI Engineering Agency
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Engineering High-Scale{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                Android, Web &amp; AI
              </span>{" "}
              Products.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We partner with ambitious startups and enterprises to design,
              build, and scale native Android apps, Next.js SaaS platforms, and
              compliance-ready AI agents.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <GlobalCtaDrawer
                label="Schedule a Free Consultation"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300"
              />
              <Link
                href="/cost-calculator"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-emerald-400/50"
              >
                Calculate App Cost <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-6">
              <div>
                <dt className="text-xs text-slate-400">Performance</dt>
                <dd className="mt-1 text-base font-bold text-white">
                  95+ Lighthouse
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Engagement</dt>
                <dd className="mt-1 text-base font-bold text-white">
                  $25&ndash;$49/hr
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Delivery</dt>
                <dd className="mt-1 text-base font-bold text-white">
                  2-Week Sprints
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-2xl">
              <Image
                src={heroMedia.src}
                alt={heroMedia.alt}
                width={heroMedia.width}
                height={heroMedia.height}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Engineering Trust Bar */}
      <section className="border-y border-slate-800/80 bg-slate-900/40 py-5">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Engineering Standards
          </span>
          <div className="flex flex-wrap gap-2.5">
            {ENGINEERING_STANDARDS.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/70 px-3 py-1 text-xs font-medium text-slate-200"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core Enterprise Service Categories */}
      <section id="services" className="scroll-reveal py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                Core Services Portfolio
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                End-to-end digital product engineering capabilities
              </h2>
            </div>
            <Link
              href="/cost-calculator"
              className="text-sm font-semibold text-emerald-300 hover:text-emerald-200"
            >
              Scope Your Stack &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => {
              const Icon =
                SERVICE_ICONS[idx % SERVICE_ICONS.length] ?? ShieldCheck;
              return (
                <article
                  key={service.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 transition hover:border-emerald-400/45"
                >
                  <div>
                    <div className="inline-grid h-11 w-11 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-sky-300">
                      {service.hero.eyebrow}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {service.hero.subheadline}
                    </p>
                  </div>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
                  >
                    Explore Service <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI & Innovation Lab Spotlight */}
      <section
        id="ai-lab"
        className="scroll-reveal border-y border-slate-800/80 bg-slate-900/45 py-16"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-emerald-400/25 bg-slate-950 shadow-2xl">
              <Image
                src={aiLabMedia.src}
                alt={aiLabMedia.alt}
                width={aiLabMedia.width}
                height={aiLabMedia.height}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Center of Excellence &middot; AndroidWebDev AI Lab
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Enterprise Generative AI, RAG &amp; Agentic Workflows
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Ship production AI features without compliance risk. From
              citation-grounded RAG over internal documents to HIPAA-aligned
              triage copilots and on-device Android ML, our AI pod moves from
              prototype to monitored production in weeks.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/services/ai-and-generative-ai"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
              >
                Explore AI Services <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cost-to-build/hipaa-compliant-ai-medical-chatbot"
                className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900/75 px-5 py-2.5 text-sm font-semibold text-slate-100 hover:border-slate-500"
              >
                AI Chatbot Cost Guide
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio / Sample Case Studies */}
      <section id="case-studies" className="scroll-reveal py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <PortfolioShowcase items={portfolioItems} />
        </div>
      </section>

      {/* 9 Enterprise Industry Verticals */}
      <section
        id="industries"
        className="scroll-reveal border-y border-slate-800/80 bg-slate-900/40 py-16"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Industries We Serve
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Domain-specific compliance &amp; product engineering
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-5 transition hover:border-emerald-400/45"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-white">{industry.title}</h3>
                    <div className="flex flex-wrap gap-1">
                      {industry.complianceBadges.slice(0, 2).map((badge) => (
                        <span
                          key={badge}
                          className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {industry.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                  Explore Industry <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Tabs */}
      <section className="scroll-reveal py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Engineering Stack
          </p>
          <h2 className="mt-2 mb-6 text-3xl font-bold tracking-tight text-white">
            Modern frameworks built for speed &amp; security
          </h2>
          <TechTabs />
        </div>
      </section>

      {/* Programmatic Cost Guides + Insights */}
      <section
        id="cost-guides"
        className="scroll-reveal border-y border-slate-800/80 bg-slate-900/40 py-16"
      >
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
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
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-6 transition hover:border-emerald-400/45"
              >
                <div>
                  <span className="inline-block rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                    {cg.funnelStage.replace("-", " ")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-white">
                    {cg.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {cg.quickAnswerSummary}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs">
                  <span className="font-semibold text-emerald-300">
                    {cg.costTable[0]?.budgetRange || "View Tiers"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-white">
                    Read Guide <ArrowRight className="h-3.5 w-3.5" />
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
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 transition hover:border-emerald-400/40"
              >
                <span className="font-mono text-xs text-emerald-300">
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
                className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5 transition hover:border-sky-400/40"
              >
                <span className="font-mono text-xs text-sky-300">
                  Engineering Blog &middot; {post.readTime}
                </span>
                <h3 className="mt-1 font-bold text-white">{post.title}</h3>
                <p className="mt-1.5 text-xs text-slate-300">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 5-Step App / AI Cost Calculator */}
      <section id="estimator" className="scroll-reveal py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                5-Step Cost Calculator
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                Calculate your Android, Web, SaaS, or AI Agent build cost
              </h2>
            </div>
            <Link
              href="/cost-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-300 hover:text-emerald-200"
            >
              Open Fullscreen Calculator <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <CostCalculatorWidget compact syncUrl={false} />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="scroll-reveal py-16">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Agency &amp; Media FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Common technical &amp; editing questions
            </h2>
          </div>
          <FaqAccordion items={FALLBACK_FAQS} />
        </div>
      </section>

      {/* Contact / Leads Section */}
      <section id="contact" className="py-16 pb-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-slate-900/95 to-slate-950 p-6 shadow-2xl sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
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
