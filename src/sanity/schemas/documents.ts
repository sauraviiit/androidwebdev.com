import { defineField, defineType } from "sanity";

export const authorSchema = defineType({
  name: "author",
  title: "Author (E-E-A-T)",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full Name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "role", title: "Role / Credentials", type: "string" }),
    defineField({ name: "bio", title: "Bio", type: "text", rows: 3 }),
    defineField({
      name: "avatar",
      title: "Avatar",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "sameAs",
      title: "Social / Authority Profiles (include LinkedIn)",
      type: "array",
      of: [{ type: "url" }],
    }),
    defineField({
      name: "linkedinUrl",
      title: "LinkedIn Profile URL",
      type: "url",
    }),
  ],
});

export const servicePageSchema = defineType({
  name: "servicePage",
  title: "Service Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (/services/[slug])",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "hero",
      title: "Hero Section",
      type: "object",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
        defineField({ name: "headline", title: "Headline", type: "string" }),
        defineField({
          name: "subheadline",
          title: "Subheadline",
          type: "text",
          rows: 3,
        }),
        defineField({ name: "cta", title: "Primary CTA", type: "cta" }),
      ],
    }),
    defineField({
      name: "deliverables",
      title: "Deliverables",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "techStack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [{ type: "faqItem" }],
    }),
    defineField({
      name: "relatedCaseStudies",
      title: "Related Case Studies",
      type: "array",
      of: [{ type: "reference", to: [{ type: "caseStudy" }] }],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

export const industryPageSchema = defineType({
  name: "industryPage",
  title: "Industry Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (/industries/[slug])",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({
      name: "challenges",
      title: "Industry Challenges",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "complianceBadges",
      title: "Compliance Badges",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. HIPAA, PCI-DSS, GDPR, SOC 2",
    }),
    defineField({
      name: "solutions",
      title: "Engineering Solutions",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [{ type: "faqItem" }],
    }),
    defineField({
      name: "relatedServices",
      title: "Related Services",
      type: "array",
      of: [{ type: "reference", to: [{ type: "servicePage" }] }],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

export const caseStudySchema = defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (/case-studies/[slug])",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "clientName",
      title: "Client Name",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "roiMetrics",
      title: "ROI Metrics",
      type: "array",
      of: [{ type: "roiMetric" }],
    }),
    defineField({
      name: "architectureSummary",
      title: "Architecture Summary",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "testimonial",
      title: "Client Testimonial",
      type: "object",
      fields: [
        defineField({ name: "quote", title: "Quote", type: "text", rows: 3 }),
        defineField({ name: "author", title: "Author", type: "string" }),
        defineField({ name: "role", title: "Role", type: "string" }),
      ],
    }),
    defineField({
      name: "techStack",
      title: "Tech Stack",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

export const guideSchema = defineType({
  name: "guide",
  title: "Technical Guide",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (/guides/[slug])",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "author",
      title: "Author (E-E-A-T)",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({ name: "publishedAt", title: "Published At", type: "datetime" }),
    defineField({ name: "readTime", title: "Read Time", type: "string" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3 }),
    defineField({
      name: "body",
      title: "Guide Sections",
      type: "array",
      of: [{ type: "text" }],
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [{ type: "faqItem" }],
    }),
    defineField({
      name: "ctaService",
      title: "CTA Service Reference",
      type: "reference",
      to: [{ type: "servicePage" }],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

export const postSchema = defineType({
  name: "post",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (/blog/[slug])",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "author",
      title: "Author (E-E-A-T)",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({ name: "publishedAt", title: "Published At", type: "datetime" }),
    defineField({ name: "readTime", title: "Read Time", type: "string" }),
    defineField({ name: "excerpt", title: "Excerpt", type: "text", rows: 3 }),
    defineField({
      name: "body",
      title: "Body Paragraphs",
      type: "array",
      of: [{ type: "text" }],
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [{ type: "faqItem" }],
    }),
    defineField({
      name: "ctaService",
      title: "CTA Service Reference",
      type: "reference",
      to: [{ type: "servicePage" }],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

export const costGuideSchema = defineType({
  name: "costGuide",
  title: "Programmatic Cost Guide",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug (/cost-to-build/[slug])",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "funnelStage",
      title: "Funnel Stage (Keyword Matrix)",
      type: "string",
      options: {
        list: [
          { title: "Cost Intent (Highest ROI)", value: "cost-intent" },
          { title: "Tech Comparison", value: "tech-comparison" },
          { title: "Solution / Hire Intent", value: "solution-compliance" },
        ],
      },
      initialValue: "cost-intent",
    }),
    defineField({
      name: "targetKeyword",
      title: "Target Keyword Pattern",
      type: "string",
    }),
    defineField({
      name: "h1Headline",
      title: "Keyword-Focused H1",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "quickAnswerSummary",
      title: "Quick-Answer Summary (40-50 words for Featured Snippets)",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(380),
    }),
    defineField({
      name: "costTable",
      title: "3-Tier Cost Table (MVP, Mid-Market, Enterprise)",
      type: "array",
      of: [{ type: "costTier" }],
      validation: (r) => r.min(3).max(3),
    }),
    defineField({
      name: "featureMatrix",
      title: "Feature & Tech Stack Matrix",
      type: "array",
      of: [{ type: "featureMatrixRow" }],
    }),
    defineField({
      name: "sections",
      title: "Structured H2/H3 Sections (Auto-indexed in Sticky TOC)",
      type: "array",
      of: [{ type: "guideSection" }],
    }),
    defineField({
      name: "midPageCta",
      title: "Mid-Page CTA Banner",
      type: "object",
      fields: [
        defineField({ name: "headline", title: "Headline", type: "string" }),
        defineField({ name: "subcopy", title: "Subcopy", type: "text", rows: 2 }),
        defineField({ name: "buttonLabel", title: "Button Label", type: "string" }),
        defineField({ name: "href", title: "Href", type: "string" }),
      ],
    }),
    defineField({
      name: "author",
      title: "Author (E-E-A-T)",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({ name: "publishedAt", title: "Published At", type: "datetime" }),
    defineField({ name: "readTime", title: "Read Time", type: "string" }),
    defineField({
      name: "faqs",
      title: "FAQs (Synced to FAQPage JSON-LD)",
      type: "array",
      of: [{ type: "faqItem" }],
    }),
    defineField({
      name: "relatedCaseStudy",
      title: "Related Case Study",
      type: "reference",
      to: [{ type: "caseStudy" }],
    }),
    defineField({
      name: "ctaService",
      title: "Primary Service Card",
      type: "reference",
      to: [{ type: "servicePage" }],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
});

export const siteMediaSchema = defineType({
  name: "siteMedia",
  title: "Site Media Manager (Single Place)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Label",
      type: "string",
      initialValue: "Global Media Assets",
    }),
    defineField({
      name: "heroShowcase",
      title: "Hero Showcase Visual (960x640)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "aiLabVisual",
      title: "AI Lab Visual (800x500)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "projectFintech",
      title: "FinTech Case Study Image (800x500)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "projectHealth",
      title: "Healthcare AI Case Study Image (800x500)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "projectCommerce",
      title: "Commerce Case Study Image (800x500)",
      type: "image",
      options: { hotspot: true },
    }),
  ],
});

export const redirectSchema = defineType({
  name: "redirect",
  title: "CMS Redirect",
  type: "document",
  fields: [
    defineField({
      name: "source",
      title: "Source Path",
      type: "string",
      description: "Must start with / (e.g. /old-services)",
      validation: (r) =>
        r
          .required()
          .custom((val) =>
            typeof val === "string" && val.startsWith("/")
              ? true
              : "Source must start with /"
          ),
    }),
    defineField({
      name: "destination",
      title: "Destination Path or URL",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "isPermanent",
      title: "Permanent (301/308)",
      type: "boolean",
      initialValue: true,
    }),
  ],
});
