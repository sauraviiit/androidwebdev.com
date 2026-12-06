import { groq } from "next-sanity";

export const SERVICES_QUERY = groq`
  *[_type == "service"] | order(order asc) {
    "slug": slug.current,
    title,
    tagline,
    summary,
    deliverables,
    stack,
    faqs
  }
`;

export const SERVICE_BY_SLUG_QUERY = groq`
  *[_type == "service" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    tagline,
    summary,
    deliverables,
    stack,
    faqs,
    seo
  }
`;

export const INDUSTRY_BY_SLUG_QUERY = groq`
  *[_type == "industry" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    summary,
    challenges,
    solutions,
    seo
  }
`;

export const CASE_STUDY_BY_SLUG_QUERY = groq`
  *[_type == "caseStudy" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    clientType,
    outcome,
    summary,
    metrics,
    stack,
    seo
  }
`;

export const POST_BY_SLUG_QUERY = groq`
  *[_type == "post" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    publishedAt,
    readTime,
    excerpt,
    body,
    seo
  }
`;
