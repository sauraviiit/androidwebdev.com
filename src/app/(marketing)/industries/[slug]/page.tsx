import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FALLBACK_INDUSTRIES } from "@/lib/content/fallback";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/seo/schema";
import { getIndustryBySlug } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_INDUSTRIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) {
    return buildMetadata({
      title: "Industry Not Found",
      description: "",
      path: `/industries/${slug}`,
      seo: { noIndex: true },
    });
  }

  return buildMetadata({
    title: `${industry.title} | AndroidWebDev`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
    silo: "Industry Vertical",
    seo: industry.seo,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) notFound();

  const path = `/industries/${industry.slug}`;

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <JsonLd
        data={buildServiceSchema({
          name: `${industry.title} Engineering`,
          description: industry.summary,
          path,
          serviceType: industry.title,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/#industries" },
          { name: industry.title, path },
        ])}
      />
      {industry.faqs.length > 0 ? (
        <JsonLd data={buildFaqSchema(industry.faqs)} />
      ) : null}

      <Link
        href="/#industries"
        className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
      >
        &larr; Industries
      </Link>

      <div className="mt-4 flex flex-wrap gap-2">
        {industry.complianceBadges.map((badge) => (
          <span
            key={badge}
            className="rounded-lg border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-1 font-mono text-xs text-emerald-300"
          >
            {badge}
          </span>
        ))}
      </div>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        {industry.title}
      </h1>
      <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
        {industry.summary}
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-white">Industry Challenges</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {industry.challenges.map((c) => (
              <li key={c}>&bull; {c}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-emerald-400/30 bg-slate-900/70 p-6">
          <h2 className="text-lg font-bold text-emerald-300">Our Solutions</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {industry.solutions.map((s) => (
              <li key={s}>&#10003; {s}</li>
            ))}
          </ul>
        </section>
      </div>

      {industry.relatedServices.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">
            Recommended Services
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {industry.relatedServices.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-emerald-400/40"
              >
                <p className="font-mono text-xs text-emerald-300">
                  {svc.hero.eyebrow}
                </p>
                <h3 className="mt-1 font-bold text-white">{svc.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {industry.faqs.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">FAQs</h2>
          <FaqAccordion items={industry.faqs} />
        </section>
      ) : null}
    </article>
  );
}
