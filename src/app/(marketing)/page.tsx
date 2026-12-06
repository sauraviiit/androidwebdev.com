import {
  ArrowRight,
  Layers,
  ShieldCheck,
  Smartphone,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { LeadForm } from "@/components/ui/LeadForm";
import { TechTabs } from "@/components/ui/TechTabs";
import { FALLBACK_FAQS } from "@/lib/content/fallback";
import { buildFaqSchema } from "@/lib/seo/schema";
import {
  getCaseStudies,
  getCostGuides,
  getGuides,
  getIndustries,
  getPosts,
  getServices,
} from "@/sanity/lib/queries";

export const revalidate = false;

const SERVICE_ICONS = [Smartphone, Layers, Zap];

export default async function HomePage() {
  const [services, industries, caseStudies, costGuides, guides, posts] =
    await Promise.all([
      getServices(),
      getIndustries(),
      getCaseStudies(),
      getCostGuides(),
      getGuides(),
      getPosts(),
    ]);

  return (
    <>
      <JsonLd data={buildFaqSchema(FALLBACK_FAQS)} />

      {/* Hero Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#3ddc84]" />
              Android Native &amp; Next.js Edge Engineering
            </div>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Android Apps &amp; Web Platforms,{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
                Built to Ship.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              We engineer native Kotlin &amp; Jetpack Compose mobile apps paired
              with RSC-first Next.js web architectures, Sanity On-Demand ISR,
              and Cloudflare edge security.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300"
              >
                Start a Project <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#estimator"
                className="inline-flex items-center rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
              >
                Estimate Scope
              </a>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-800/80 pt-6">
              <div>
                <dt className="text-xs text-slate-400">LCP Budget</dt>
                <dd className="mt-1 text-base font-bold text-white">&lt; 1.8s</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Lighthouse</dt>
                <dd className="mt-1 text-base font-bold text-white">95+ Mobile</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">CMS Refresh</dt>
                <dd className="mt-1 text-base font-bold text-white">&lt; 2s ISR</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 shadow-2xl">
              <div className="flex items-center gap-2 border-b border-slate-800 bg-slate-950/80 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 font-mono text-xs text-slate-400">
                  seo-silos.config.json
                </span>
              </div>
              <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-300">
                <code>{`{
  "domain": "androidwebdev.com",
  "silos": ["/services", "/industries", "/case-studies", "/guides", "/blog"],
  "dedupe": "React.cache() + GROQ",
  "schema": "schema-dts (XSS-safe JSON-LD)",
  "og": "Sanity 1200x630 -> /api/og fallback",
  "edge": "Cloudflare Workers + On-Demand ISR"
}`}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Services Pillar Section */}
      <section id="services" className="scroll-reveal py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Service Pillars
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Modular engineering across mobile, web, and cloud edge
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {services.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length] ?? ShieldCheck;
              return (
                <article
                  key={service.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-emerald-400/40"
                >
                  <div>
                    <div className="inline-grid h-11 w-11 place-items-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-white">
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
                    Explore Pillar <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack Tabs */}
      <section className="scroll-reveal border-y border-slate-800/80 bg-slate-900/40 py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Core Architecture
          </p>
          <h2 className="mt-2 mb-6 text-3xl font-bold tracking-tight text-white">
            Built for zero-bloat performance and security
          </h2>
          <TechTabs />
        </div>
      </section>

      {/* Industries, Case Studies & Guides */}
      <section id="industries" className="scroll-reveal py-16">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Industry Verticals
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Compliance-ready domain architectures
            </h2>
            <div className="mt-6 space-y-4">
              {industries.map((industry) => (
                <Link
                  key={industry.slug}
                  href={`/industries/${industry.slug}`}
                  className="block rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-emerald-400/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-white">{industry.title}</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {industry.complianceBadges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{industry.summary}</p>
                </Link>
              ))}
            </div>
          </div>

          <div id="case-studies">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Proof &amp; Engineering Guides
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">
              Measured ROI &amp; technical deep-dives
            </h2>
            <div id="guides" className="mt-6 space-y-4">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.slug}
                  href={`/case-studies/${cs.slug}`}
                  className="block rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-sky-400/40"
                >
                  <span className="font-mono text-xs text-sky-300">
                    Case Study &middot; {cs.clientName}
                  </span>
                  <h3 className="mt-1 font-bold text-white">{cs.title}</h3>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs">
                    {cs.roiMetrics.map((m) => (
                      <span key={m.label} className="text-slate-300">
                        <strong className="text-emerald-300">{m.value}</strong>{" "}
                        {m.label}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
              {guides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="block rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-emerald-400/40"
                >
                  <span className="font-mono text-xs text-emerald-300">
                    Guide &middot; {guide.readTime}
                  </span>
                  <h3 className="mt-1 font-bold text-white">{guide.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{guide.excerpt}</p>
                </Link>
              ))}
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-emerald-400/40"
                >
                  <span className="font-mono text-xs text-slate-400">
                    Blog &middot; {post.readTime}
                  </span>
                  <h3 className="mt-1 font-bold text-white">{post.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-300">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programmatic Cost Guides (High-Intent Keyword Matrix) */}
      <section id="cost-guides" className="scroll-reveal py-16">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              2027 Cost &amp; Architecture Guides
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Transparent MVP, Mid-Market &amp; Enterprise cost breakdowns
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {costGuides.map((cg) => (
              <Link
                key={cg.slug}
                href={`/cost-to-build/${cg.slug}`}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 transition hover:border-emerald-400/45"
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
              Architecture FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Common technical questions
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
                Ready to launch on Android &amp; Web?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Submit your brief directly through our rate-limited{" "}
                <code className="rounded bg-slate-800 px-1.5 py-0.5 text-emerald-300">
                  /api/leads
                </code>{" "}
                endpoint protected for Cloudflare Turnstile &amp; CRM webhooks.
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
