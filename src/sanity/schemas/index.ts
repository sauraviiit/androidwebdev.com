import type { SchemaTypeDefinition } from "sanity";
import {
  costTierSchema,
  ctaSchema,
  faqSchema,
  featureMatrixRowSchema,
  guideSectionSchema,
  roiMetricSchema,
  seoSchema,
} from "./blocks";
import {
  authorSchema,
  caseStudySchema,
  costGuideSchema,
  guideSchema,
  industryPageSchema,
  postSchema,
  redirectSchema,
  servicePageSchema,
  siteMediaSchema,
} from "./documents";

export const schemaTypes: SchemaTypeDefinition[] = [
  seoSchema,
  ctaSchema,
  faqSchema,
  roiMetricSchema,
  costTierSchema,
  featureMatrixRowSchema,
  guideSectionSchema,
  authorSchema,
  siteMediaSchema,
  servicePageSchema,
  industryPageSchema,
  caseStudySchema,
  guideSchema,
  costGuideSchema,
  postSchema,
  redirectSchema,
];
