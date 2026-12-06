import type { SchemaTypeDefinition } from "sanity";
import {
  ctaSchema,
  faqSchema,
  roiMetricSchema,
  seoSchema,
} from "./blocks";
import {
  authorSchema,
  caseStudySchema,
  guideSchema,
  industryPageSchema,
  postSchema,
  redirectSchema,
  servicePageSchema,
} from "./documents";

export const schemaTypes: SchemaTypeDefinition[] = [
  seoSchema,
  ctaSchema,
  faqSchema,
  roiMetricSchema,
  authorSchema,
  servicePageSchema,
  industryPageSchema,
  caseStudySchema,
  guideSchema,
  postSchema,
  redirectSchema,
];
