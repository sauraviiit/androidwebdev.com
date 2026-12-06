import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FALLBACK_CASE_STUDIES,
  type CaseStudyItem,
} from "@/lib/content/fallback";
import { buildMetadata } from "@/lib/seo/metadata";
import { sanityFetch } from "@/sanity/lib/client";
import { CASE_STUDY_BY_SLUG_QUERY } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_CASE_STUDIES.map((item) => ({ slug: item.slug }));
}

async function getCaseStudy(slug: string): Promise<CaseStudyItem | null> {
  const cms = await sanityFetch<CaseStudyItem>({
    query: CASE_STUDY_BY_SLUG_QUERY,
    params: { slug },
    tags: ["caseStudy", `caseStudy:${slug}`],
  });
  return cms ?? FALLBACK_CASE_STUDIES.find((c) => c.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getCaseStudy(slug);
  if (!item) return buildMetadata({ title: "Case Study Not Found", description: "", noIndex: true });

  return buildMetadata({
    title: `${item.title} | AndroidWebDev`,
    description: item.summary,
    path: `/case-studies/${item.slug}`,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = await getCaseStudy(slug);
  if (!item) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <Link
        href="/#case-studies"
        className="font-mono text-xs uppercase tracking-widest text-sky-400 hover:text-sky-300"
      >
        &larr; Case Studies
      </Link>
      <p className="mt-4 font-mono text-xs text-slate-400">{item.clientType}</p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        {item.title}
      </h1>
      <p className="mt-4 text-lg font-medium text-emerald-300">{item.outcome}</p>
      <p className="mt-4 text-base leading-relaxed text-slate-300">
        {item.summary}
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {item.metrics.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5"
          >
            <p className="text-xs text-slate-400">{m.label}</p>
            <p className="mt-1 text-2xl font-extrabold text-white">{m.value}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
