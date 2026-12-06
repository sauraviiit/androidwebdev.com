import { defineField, defineType } from "sanity";

export const seoSchema = defineType({
  name: "seo",
  title: "SEO Settings",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      description: "Recommended maximum 60 characters for Google SERP.",
      validation: (rule) =>
        rule.max(60).warning("Keep Meta Title at or under 60 characters."),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description: "Recommended maximum 160 characters.",
      validation: (rule) =>
        rule
          .max(160)
          .warning("Keep Meta Description at or under 160 characters."),
    }),
    defineField({
      name: "canonicalUrl",
      title: "Canonical URL Override",
      type: "url",
      description: "Optional override if content is syndicated.",
    }),
    defineField({
      name: "noIndex",
      title: "No Index",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "ogImage",
      title: "OpenGraph Image (1200x630)",
      type: "image",
      options: { hotspot: true },
      description: "Recommended 1200x630px. Falls back to dynamic /api/og card.",
    }),
  ],
});

export const ctaSchema = defineType({
  name: "cta",
  title: "Call To Action",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "string" }),
    defineField({ name: "href", title: "URL / Anchor", type: "string" }),
  ],
});

export const faqSchema = defineType({
  name: "faqItem",
  title: "FAQ Item",
  type: "object",
  fields: [
    defineField({ name: "question", title: "Question", type: "string" }),
    defineField({ name: "answer", title: "Answer", type: "text", rows: 3 }),
  ],
});

export const roiMetricSchema = defineType({
  name: "roiMetric",
  title: "ROI Metric",
  type: "object",
  fields: [
    defineField({
      name: "value",
      title: "Value",
      type: "string",
      description: "e.g. 22% or 1.1s",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      title: "Label",
      type: "string",
      description: "e.g. Higher Conversion",
      validation: (rule) => rule.required(),
    }),
  ],
});
