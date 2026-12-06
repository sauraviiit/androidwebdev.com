import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import Link from "next/link";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { StickyToc, type TocHeading } from "@/components/ui/StickyToc";
import type { CostGuideData } from "@/lib/content/cost-guides";
import { DEFAULT_AUTHOR } from "@/lib/content/fallback";

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const FUNNEL_LABELS: Record<CostGuideData["funnelStage"], string> = {
  "cost-intent": "Cost Intent Guide",
  "tech-comparison": "Tech Comparison",
  "solution-compliance": "Solution & Compliance",
};

export function CostGuideTemplate({ guide }: { guide: CostGuideData }) {
  const author = guide.author ?? DEFAULT_AUTHOR;
  const linkedin =
    author.linkedinUrl ||
    author.sameAs?.find((url) => url.includes("linkedin.com"));

  const sectionHeadings: TocHeading[] = [
    { id: "cost-table", label: "3-Tier Cost & Timeline Table", level: "h2" },
    {
      id: "feature-matrix",
      label: "Feature & Tech Stack Matrix",
      level: "h2",
    },
    ...guide.sections.map((sec) => ({
      id: slugifyHeading(sec.heading),
      label: sec.heading,
      level: sec.level,
    })),
    ...(guide.faqs.length > 0
      ? [{ id: "faqs", label: "Frequently Asked Questions", level: "h2" as const }]
      : []),
  ];

  const firstHalf = guide.sections.slice(
    0,
    Math.max(1, Math.ceil(guide.sections.length / 2))
  );
  const secondHalf = guide.sections.slice(firstHalf.length);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-14 pb-24 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <Link
            href="/#guides"
            className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
          >
            &larr; All Cost Guides
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
              {FUNNEL_LABELS[guide.funnelStage]}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {guide.publishedAt} &middot; {guide.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {guide.h1Headline}
          </h1>

          {/* Quick-Answer Hero Block (40-50 word Featured Snippet summary) */}
          <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-5 sm:p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">
              Quick Cost Summary
            </p>
            <p className="mt-2 text-base leading-relaxed text-slate-100">
              {guide.quickAnswerSummary}
            </p>
          </div>

          {/* E-E-A-T Author Profile */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/65 p-4">
            <div>
              <p className="text-sm font-bold text-white">
                {author.name}{" "}
                <span className="font-normal text-emerald-300">
                  &middot; {author.role}
                </span>
              </p>
              <p className="mt-0.5 text-xs text-slate-400">{author.bio}</p>
            </div>
            {linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-sky-300 transition hover:border-sky-400"
              >
                LinkedIn <ExternalLink className="h-3 w-3" />
              </a>
            ) : null}
          </div>

          {/* Structured 3-Tier costTable Block */}
          <section id="cost-table" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white">
              3-Tier Cost &amp; Timeline Breakdown
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/75">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/70 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-3.5">Tier</th>
                    <th className="px-4 py-3.5">Timeline</th>
                    <th className="px-4 py-3.5">Team Size</th>
                    <th className="px-4 py-3.5">Budget Range</th>
                    <th className="px-4 py-3.5">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-200">
                  {guide.costTable.map((row) => (
                    <tr key={row.tierName} className="hover:bg-slate-800/30">
                      <td className="px-4 py-4 font-bold text-emerald-300">
                        {row.tierName}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs">
                        {row.timeline}
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-300">
                        {row.teamSize}
                      </td>
                      <td className="px-4 py-4 font-semibold text-white">
                        {row.budgetRange}
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-300">
                        {row.bestFor || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Feature & Tech Stack Matrix */}
          <section id="feature-matrix" className="mt-12 scroll-mt-24">
            <h2 className="text-2xl font-bold text-white">
              Feature &amp; Tech Stack Matrix
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/75">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/70 text-xs uppercase tracking-wider text-slate-400">
                    <th className="px-4 py-3.5">Module</th>
                    <th className="px-4 py-3.5">Core Features (MVP)</th>
                    <th className="px-4 py-3.5">AI / Advanced Scope</th>
                    <th className="px-4 py-3.5">Recommended Stack</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-200">
                  {guide.featureMatrix.map((row) => (
                    <tr key={row.capability} className="hover:bg-slate-800/30">
                      <td className="px-4 py-4 font-semibold text-white">
                        {row.capability}
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-300">
                        {row.coreScope}
                      </td>
                      <td className="px-4 py-4 text-xs text-sky-200">
                        {row.advancedAiScope}
                      </td>
                      <td className="px-4 py-4 text-xs">
                        <span className="block font-mono text-emerald-300">
                          {row.recommendedStack}
                        </span>
                        {row.recommendedServiceSlug ? (
                          <Link
                            href={`/services/${row.recommendedServiceSlug}`}
                            className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-sky-300 underline decoration-sky-400/40 hover:text-sky-200"
                          >
                            View Service Pillar &rarr;
                          </Link>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* First Half of Structured Sections */}
          {firstHalf.map((sec) => {
            const id = slugifyHeading(sec.heading);
            return (
              <section key={id} id={id} className="mt-10 scroll-mt-24">
                {sec.level === "h3" ? (
                  <h3 className="text-xl font-bold text-white">{sec.heading}</h3>
                ) : (
                  <h2 className="text-2xl font-bold text-white">
                    {sec.heading}
                  </h2>
                )}
                <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-300">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            );
          })}

          {/* Inline Mid-Page CTA Conversion Hook */}
          <div
            id="estimate-cta"
            className="my-12 rounded-2xl border border-emerald-400/35 bg-gradient-to-r from-emerald-500/15 via-slate-900 to-sky-500/15 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-lg">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Interactive Scope Tool
                </p>
                <h2 className="mt-1 text-2xl font-bold text-white">
                  {guide.midPageCta.headline}
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  {guide.midPageCta.subcopy}
                </p>
              </div>
              <Link
                href="/cost-calculator"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
              >
                {guide.midPageCta.buttonLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6">
              <CostCalculatorWidget compact syncUrl={false} />
            </div>
          </div>

          {/* Remaining Structured Sections */}
          {secondHalf.map((sec) => {
            const id = slugifyHeading(sec.heading);
            return (
              <section key={id} id={id} className="mt-10 scroll-mt-24">
                {sec.level === "h3" ? (
                  <h3 className="text-xl font-bold text-white">{sec.heading}</h3>
                ) : (
                  <h2 className="text-2xl font-bold text-white">
                    {sec.heading}
                  </h2>
                )}
                <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-300">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            );
          })}

          {/* FAQs */}
          {guide.faqs.length > 0 ? (
            <section id="faqs" className="mt-12 scroll-mt-24">
              <h2 className="mb-4 text-2xl font-bold text-white">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={guide.faqs} />
            </section>
          ) : null}

          {/* Bottom Related Case Study + Service Card */}
          <section className="mt-12 grid gap-4 sm:grid-cols-2">
            {guide.relatedCaseStudy ? (
              <Link
                href={`/case-studies/${guide.relatedCaseStudy.slug}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 transition hover:border-sky-400/40"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-sky-300">
                  Related Case Study &middot; {guide.relatedCaseStudy.clientName}
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">
                  {guide.relatedCaseStudy.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  {guide.relatedCaseStudy.roiMetrics.map((m) => (
                    <span key={m.label} className="text-slate-300">
                      <strong className="text-emerald-300">{m.value}</strong>{" "}
                      {m.label}
                    </span>
                  ))}
                </div>
              </Link>
            ) : null}

            {guide.ctaService ? (
              <Link
                href={`/services/${guide.ctaService.slug}`}
                className="rounded-2xl border border-emerald-400/30 bg-slate-900/75 p-6 transition hover:border-emerald-400"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                  Recommended Service Pillar
                </p>
                <h3 className="mt-2 text-lg font-bold text-white">
                  {guide.ctaService.title}
                </h3>
                <p className="mt-2 text-xs text-slate-300">
                  {guide.ctaService.hero.subheadline}
                </p>
              </Link>
            ) : null}
          </section>
        </article>

        {/* Right Sticky TOC + Mobile Jump-to-Estimate */}
        <div className="lg:col-span-4">
          <StickyToc headings={sectionHeadings} estimateAnchor="#cost-table" />
        </div>
      </div>
    </div>
  );
}
