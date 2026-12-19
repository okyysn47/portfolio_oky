import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { blogPosts, profile } from "@/data/portfolio";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-5 pt-28 pb-16 sm:px-10">
      <FadeIn>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-[#e8e6d9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Blog</span>
        </Link>
      </FadeIn>

      <FadeIn delay={0.05}>
        <header className="space-y-4 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 text-[#3d8b6b]" />
              {post.date}
            </span>
            <span>·</span>
            <span>{post.readTime}</span>
            <span>·</span>
            <span>{profile.name}</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-[#e8e6d9] sm:text-3xl">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-xs text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="space-y-5 text-sm leading-7 text-zinc-300 sm:text-base">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </FadeIn>
    </article>
  );
}
