import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  FALLBACK_SERVICES,
  type ServiceItem,
} from "@/lib/content/fallback";
import {
  buildFaqJsonLd,
  buildMetadata,
  buildServiceJsonLd,
} from "@/lib/seo/metadata";
import { sanityFetch } from "@/sanity/lib/client";
import { SERVICE_BY_SLUG_QUERY } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_SERVICES.map((item) => ({ slug: item.slug }));
}

async function getService(slug: string): Promise<ServiceItem | null> {
  const cms = await sanityFetch<ServiceItem>({
    query: SERVICE_BY_SLUG_QUERY,
    params: { slug },
    tags: ["service", `service:${slug}`],
  });
  return cms ?? FALLBACK_SERVICES.find((s) => s.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) return buildMetadata({ title: "Service Not Found", description: "", noIndex: true });

  return buildMetadata({
    title: `${service.title} | AndroidWebDev`,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getService(slug);
  if (!service) notFound();

  const serviceJsonLd = buildServiceJsonLd({
    name: service.title,
    description: service.summary,
    slug: service.slug,
  });
  const faqJsonLd = service.faqs.length > 0 ? buildFaqJsonLd(service.faqs) : null;

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}

      <Link
        href="/#services"
        className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
      >
        &larr; All Services
      </Link>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        {service.title}
      </h1>
      <p className="mt-3 font-mono text-sm text-sky-300">{service.tagline}</p>
      <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
        {service.summary}
      </p>

      <section className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <h2 className="text-lg font-bold text-white">Key Deliverables</h2>
        <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-white">Core Stack</h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs font-medium text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {service.faqs.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">FAQs</h2>
          <FaqAccordion items={service.faqs} />
        </section>
      ) : null}
    </article>
  );
}
