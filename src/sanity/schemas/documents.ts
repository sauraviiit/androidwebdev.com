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
      title: "Social / Authority Profiles",
      type: "array",
      of: [{ type: "url" }],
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
