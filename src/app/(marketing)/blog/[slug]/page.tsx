import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FALLBACK_POSTS, type BlogPostItem } from "@/lib/content/fallback";
import { buildMetadata } from "@/lib/seo/metadata";
import { sanityFetch } from "@/sanity/lib/client";
import { POST_BY_SLUG_QUERY } from "@/sanity/lib/queries";

export const revalidate = false;

export async function generateStaticParams() {
  return FALLBACK_POSTS.map((item) => ({ slug: item.slug }));
}

async function getPost(slug: string): Promise<BlogPostItem | null> {
  const cms = await sanityFetch<BlogPostItem>({
    query: POST_BY_SLUG_QUERY,
    params: { slug },
    tags: ["post", `post:${slug}`],
  });
  return cms ?? FALLBACK_POSTS.find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return buildMetadata({ title: "Post Not Found", description: "", noIndex: true });

  return buildMetadata({
    title: `${post.title} | AndroidWebDev Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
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

      <div className="mt-8 space-y-5 text-base leading-relaxed text-slate-300">
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
