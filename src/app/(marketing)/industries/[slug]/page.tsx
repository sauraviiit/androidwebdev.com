import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FALLBACK_INDUSTRIES,
  type IndustryItem,
} from "@/lib/content/fallback";
import { buildMetadata } from "@/lib/seo/metadata";
import { sanityFetch } from "@/sanity/lib/client";
import { INDUSTRY_BY_SLUG_QUERY } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_INDUSTRIES.map((item) => ({ slug: item.slug }));
}

async function getIndustry(slug: string): Promise<IndustryItem | null> {
  const cms = await sanityFetch<IndustryItem>({
    query: INDUSTRY_BY_SLUG_QUERY,
    params: { slug },
    tags: ["industry", `industry:${slug}`],
  });
  return cms ?? FALLBACK_INDUSTRIES.find((i) => i.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) return buildMetadata({ title: "Industry Not Found", description: "", noIndex: true });

  return buildMetadata({
    title: `${industry.title} | AndroidWebDev`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await getIndustry(slug);
  if (!industry) notFound();

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <Link
        href="/#industries"
        className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
      >
        &larr; Industries
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        {industry.title}
      </h1>
      <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
        {industry.summary}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-white">Typical Bottlenecks</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {industry.challenges.map((c) => (
              <li key={c}>&bull; {c}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-emerald-400/30 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-emerald-300">Our Solution</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {industry.solutions.map((s) => (
              <li key={s}>&#10003; {s}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
