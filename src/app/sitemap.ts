import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/schema";
import { getSitemapDocuments, type SitemapDoc } from "@/sanity/lib/queries";

const ROUTE_MAP: Record<
  SitemapDoc["_type"],
  { prefix: string; priority: number; changeFrequency: "weekly" | "monthly" }
> = {
  servicePage: { prefix: "/services", priority: 0.9, changeFrequency: "weekly" },
  industryPage: { prefix: "/industries", priority: 0.9, changeFrequency: "weekly" },
  caseStudy: { prefix: "/case-studies", priority: 0.8, changeFrequency: "monthly" },
  guide: { prefix: "/guides", priority: 0.8, changeFrequency: "monthly" },
  costGuide: { prefix: "/cost-to-build", priority: 0.8, changeFrequency: "monthly" },
  post: { prefix: "/blog", priority: 0.7, changeFrequency: "monthly" },
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const docs = await getSitemapDocuments();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/cost-calculator`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];

  const docEntries: MetadataRoute.Sitemap = docs.map((doc) => {
    const config = ROUTE_MAP[doc._type];
    return {
      url: `${SITE_URL}${config.prefix}/${doc.slug}`,
      lastModified: doc._updatedAt ? new Date(doc._updatedAt) : new Date(),
      changeFrequency: config.changeFrequency,
      priority: config.priority,
    };
  });

  return [...staticRoutes, ...docEntries];
}
