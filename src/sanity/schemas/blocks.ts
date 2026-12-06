import { defineField, defineType } from "sanity";

export const seoSchema = defineType({
  name: "seo",
  title: "SEO Settings",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Meta Title", type: "string" }),
    defineField({ name: "description", title: "Meta Description", type: "text", rows: 3 }),
    defineField({ name: "noIndex", title: "No Index", type: "boolean", initialValue: false }),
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
