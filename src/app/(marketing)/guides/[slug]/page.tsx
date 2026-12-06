import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { StickyToc, type TocHeading } from "@/components/ui/StickyToc";
import { DEFAULT_AUTHOR, FALLBACK_GUIDES } from "@/lib/content/fallback";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildFaqSchema, buildTechArticleSchema } from "@/lib/seo/schema";
import { getGuideBySlug } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_GUIDES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) {
    return buildMetadata({
      title: "Guide Not Found",
      description: "",
      path: `/guides/${slug}`,
      seo: { noIndex: true },
    });
  }

  return buildMetadata({
    title: `${guide.title} | AndroidWebDev Guides`,
    description: guide.excerpt,
    path: `/guides/${guide.slug}`,
    silo: "Technical Guide",
    seo: guide.seo,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = await getGuideBySlug(slug);
  if (!guide) notFound();

  const author = guide.author ?? DEFAULT_AUTHOR;
  const linkedin =
    author.linkedinUrl ||
    author.sameAs?.find((url) => url.includes("linkedin.com"));
  const path = `/guides/${guide.slug}`;

  const headings: TocHeading[] = [
    { id: "overview", label: "Architecture Overview", level: "h2" },
    { id: "deep-dive", label: "Implementation Breakdown", level: "h2" },
    ...(guide.faqs.length > 0
      ? [{ id: "faqs", label: "FAQs", level: "h2" as const }]
      : []),
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 pb-24 sm:px-6">
      <JsonLd
        data={buildTechArticleSchema({
          headline: guide.title,
          description: guide.excerpt,
          path,
          publishedAt: guide.publishedAt,
          updatedAt: guide._updatedAt,
          author,
        })}
      />
      {guide.faqs.length > 0 ? (
        <JsonLd data={buildFaqSchema(guide.faqs)} />
      ) : null}

      <div className="grid gap-10 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <Link
            href="/#guides"
            className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
          >
            &larr; Engineering Guides
          </Link>

          <p className="mt-4 font-mono text-xs text-slate-400">
            {guide.publishedAt} &middot; {guide.readTime}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {guide.title}
          </h1>
          <p id="overview" className="mt-4 scroll-mt-24 text-lg text-slate-300">
            {guide.excerpt}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
            <div>
              <p className="font-semibold text-white">
                {author.name}{" "}
                <span className="font-normal text-emerald-300">
                  &middot; {author.role}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-400">{author.bio}</p>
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

          <section id="deep-dive" className="mt-8 scroll-mt-24 space-y-5 text-base leading-relaxed text-slate-300">
            {guide.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          {guide.ctaService ? (
            <div className="mt-10 rounded-2xl border border-emerald-400/30 bg-slate-900/75 p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Related Service Pillar
              </p>
              <h2 className="mt-1 text-xl font-bold text-white">
                {guide.ctaService.title}
              </h2>
              <Link
                href={`/services/${guide.ctaService.slug}`}
                className="mt-4 inline-flex rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
              >
                Explore Service
              </Link>
            </div>
          ) : null}

          {guide.faqs.length > 0 ? (
            <section id="faqs" className="mt-12 scroll-mt-24">
              <h2 className="mb-4 text-xl font-bold text-white">FAQs</h2>
              <FaqAccordion items={guide.faqs} />
            </section>
          ) : null}
        </article>

        <div className="lg:col-span-4">
          <StickyToc headings={headings} estimateAnchor="/#estimator" />
        </div>
      </div>
    </div>
  );
}
