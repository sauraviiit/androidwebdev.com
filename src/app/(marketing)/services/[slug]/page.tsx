import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { FALLBACK_SERVICES } from "@/lib/content/fallback";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildServiceSchema,
} from "@/lib/seo/schema";
import { getServiceBySlug } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_SERVICES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return buildMetadata({
      title: "Service Not Found",
      description: "",
      path: `/services/${slug}`,
      seo: { noIndex: true },
    });
  }

  return buildMetadata({
    title: `${service.title} | AndroidWebDev`,
    description: service.hero.subheadline,
    path: `/services/${service.slug}`,
    silo: "Service Pillar",
    seo: service.seo,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <JsonLd
        data={buildServiceSchema({
          name: service.title,
          description: service.hero.subheadline,
          path,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/#services" },
          { name: service.title, path },
        ])}
      />
      {service.faqs.length > 0 ? (
        <JsonLd data={buildFaqSchema(service.faqs)} />
      ) : null}

      <Link
        href="/#services"
        className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
      >
        &larr; All Services
      </Link>
      <p className="mt-4 font-mono text-xs uppercase tracking-wider text-sky-300">
        {service.hero.eyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        {service.hero.headline || service.title}
      </h1>
      <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
        {service.hero.subheadline}
      </p>

      <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 className="text-lg font-bold text-white">Key Deliverables</h2>
        <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-white">Core Tech Stack</h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {service.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {service.relatedCaseStudies.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">
            Related Case Studies
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {service.relatedCaseStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}`}
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-sky-400/40"
              >
                <p className="font-mono text-xs text-sky-300">{cs.clientName}</p>
                <h3 className="mt-1 font-bold text-white">{cs.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {service.faqs.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">FAQs</h2>
          <FaqAccordion items={service.faqs} />
        </section>
      ) : null}

      <section className="mt-14">
        <h2 className="mb-4 text-2xl font-bold text-white">
          Estimate Your {service.title} Scope
        </h2>
        <CostCalculatorWidget compact syncUrl={false} />
      </section>
    </article>
  );
}
