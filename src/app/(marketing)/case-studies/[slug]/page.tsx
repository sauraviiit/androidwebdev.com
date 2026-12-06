import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { FALLBACK_CASE_STUDIES } from "@/lib/content/fallback";
import { resolveMedia } from "@/lib/media/registry";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildArticleSchema, buildBreadcrumbSchema } from "@/lib/seo/schema";
import { getCaseStudyBySlug, getSiteMedia } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_CASE_STUDIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCaseStudyBySlug(slug);
  if (!item) {
    return buildMetadata({
      title: "Case Study Not Found",
      description: "",
      path: `/case-studies/${slug}`,
      seo: { noIndex: true },
    });
  }

  return buildMetadata({
    title: `${item.title} | AndroidWebDev`,
    description: item.architectureSummary,
    path: `/case-studies/${item.slug}`,
    silo: "Case Study",
    seo: item.seo,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [item, siteMedia] = await Promise.all([
    getCaseStudyBySlug(slug),
    getSiteMedia(),
  ]);
  if (!item) notFound();

  const path = `/case-studies/${item.slug}`;
  const media = resolveMedia(item.mediaKey ?? "projectFintech", siteMedia);

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <JsonLd
        data={buildArticleSchema({
          headline: item.title,
          description: item.architectureSummary,
          path,
          updatedAt: item._updatedAt,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/#case-studies" },
          { name: item.title, path },
        ])}
      />

      <Link
        href="/#case-studies"
        className="font-mono text-xs uppercase tracking-widest text-sky-400 hover:text-sky-300"
      >
        &larr; Case Studies
      </Link>
      <p className="mt-4 font-mono text-xs text-slate-400">
        {item.clientName}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        {item.title}
      </h1>

      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
        <Image
          src={media.src}
          alt={media.alt}
          width={media.width}
          height={media.height}
          priority
          className="h-auto w-full object-cover"
        />
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {item.roiMetrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5"
          >
            <p className="text-3xl font-extrabold text-emerald-300">
              {m.value}
            </p>
            <p className="mt-1 text-xs text-slate-400">{m.label}</p>
          </div>
        ))}
      </div>

      <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 className="text-lg font-bold text-white">Architecture Summary</h2>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          {item.architectureSummary}
        </p>
      </section>

      {item.testimonial ? (
        <blockquote className="mt-8 rounded-2xl border border-emerald-400/25 bg-slate-900/60 p-6">
          <p className="text-base italic text-slate-200">
            &ldquo;{item.testimonial.quote}&rdquo;
          </p>
          <footer className="mt-3 font-mono text-xs text-emerald-300">
            &mdash; {item.testimonial.author}, {item.testimonial.role}
          </footer>
        </blockquote>
      ) : null}
    </article>
  );
}
