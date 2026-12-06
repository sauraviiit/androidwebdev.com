import type { SchemaTypeDefinition } from "sanity";
import { ctaSchema, faqSchema, seoSchema } from "./blocks";
import {
  caseStudySchema,
  industrySchema,
  postSchema,
  serviceSchema,
} from "./documents";

export const schemaTypes: SchemaTypeDefinition[] = [
  seoSchema,
  ctaSchema,
  faqSchema,
  serviceSchema,
  industrySchema,
  caseStudySchema,
  postSchema,
];
