import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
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
  const path = `/guides/${guide.slug}`;

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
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
      <p className="mt-4 text-lg text-slate-300">{guide.excerpt}</p>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
        <p className="font-semibold text-white">
          {author.name}{" "}
          <span className="font-normal text-emerald-300">
            &middot; {author.role}
          </span>
        </p>
        <p className="mt-1 text-xs text-slate-400">{author.bio}</p>
      </div>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-300">
        {guide.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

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
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">FAQs</h2>
          <FaqAccordion items={guide.faqs} />
        </section>
      ) : null}
    </article>
  );
}
