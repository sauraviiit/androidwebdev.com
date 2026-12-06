import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CostGuideTemplate } from "@/components/sections/CostGuideTemplate";
import { JsonLd } from "@/components/seo/JsonLd";
import { FALLBACK_COST_GUIDES } from "@/lib/content/cost-guides";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildTechArticleSchema,
} from "@/lib/seo/schema";
import { getCostGuideBySlug } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_COST_GUIDES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getCostGuideBySlug(slug);
  if (!guide) {
    return buildMetadata({
      title: "Cost Guide Not Found",
      description: "",
      path: `/cost-to-build/${slug}`,
      seo: { noIndex: true },
    });
  }

  return buildMetadata({
    title: `${guide.title} | AndroidWebDev`,
    description: guide.quickAnswerSummary,
    path: `/cost-to-build/${guide.slug}`,
    silo: "Cost Guide",
    seo: guide.seo,
  });
}

export default async function CostToBuildPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = await getCostGuideBySlug(slug);
  if (!guide) notFound();

  const path = `/cost-to-build/${guide.slug}`;

  return (
    <>
      <JsonLd
        data={buildTechArticleSchema({
          headline: guide.h1Headline,
          description: guide.quickAnswerSummary,
          path,
          publishedAt: guide.publishedAt,
          updatedAt: guide._updatedAt,
          author: guide.author,
        })}
      />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cost Guides", path: "/#guides" },
          { name: guide.title, path },
        ])}
      />
      {guide.faqs.length > 0 ? (
        <JsonLd data={buildFaqSchema(guide.faqs)} />
      ) : null}

      <CostGuideTemplate guide={guide} />
    </>
  );
}
