import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { DEFAULT_AUTHOR, FALLBACK_POSTS } from "@/lib/content/fallback";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildFaqSchema, buildTechArticleSchema } from "@/lib/seo/schema";
import { getPostBySlug } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_POSTS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return buildMetadata({
      title: "Post Not Found",
      description: "",
      path: `/blog/${slug}`,
      seo: { noIndex: true },
    });
  }

  return buildMetadata({
    title: `${post.title} | AndroidWebDev Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    silo: "Engineering Blog",
    seo: post.seo,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const author = post.author ?? DEFAULT_AUTHOR;
  const path = `/blog/${post.slug}`;

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <JsonLd
        data={buildTechArticleSchema({
          headline: post.title,
          description: post.excerpt,
          path,
          publishedAt: post.publishedAt,
          updatedAt: post._updatedAt,
          author,
        })}
      />
      {post.faqs.length > 0 ? (
        <JsonLd data={buildFaqSchema(post.faqs)} />
      ) : null}

      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
      >
        &larr; Home
      </Link>
      <p className="mt-4 font-mono text-xs text-slate-400">
        {post.publishedAt} &middot; {post.readTime}
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-4 text-lg text-slate-300">{post.excerpt}</p>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm">
        <p className="font-semibold text-white">
          {author.name}{" "}
          <span className="font-normal text-emerald-300">
            &middot; {author.role}
          </span>
        </p>
        <p className="mt-1 text-xs text-slate-400">{author.bio}</p>
      </div>

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-300">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {post.ctaService ? (
        <div className="mt-10 rounded-2xl border border-emerald-400/30 bg-slate-900/75 p-6">
          <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
            Related Service Pillar
          </p>
          <h2 className="mt-1 text-xl font-bold text-white">
            {post.ctaService.title}
          </h2>
          <Link
            href={`/services/${post.ctaService.slug}`}
            className="mt-4 inline-flex rounded-xl bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-300"
          >
            Explore Service
          </Link>
        </div>
      ) : null}

      {post.faqs.length > 0 ? (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold text-white">FAQs</h2>
          <FaqAccordion items={post.faqs} />
        </section>
      ) : null}

      <section className="mt-14">
        <h2 className="mb-4 text-2xl font-bold text-white">
          Estimate Your Project Cost
        </h2>
        <CostCalculatorWidget compact syncUrl={false} />
      </section>
    </article>
  );
}
