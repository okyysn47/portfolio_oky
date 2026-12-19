import type { Metadata } from "next";
import { FadeIn } from "@/components/motion";
import { BlogList } from "@/components/blog-list";
import { blogPosts, profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Blog",
  description: `Catatan dan tulisan dari ${profile.name} seputar pengembangan sistem informasi, pengujian aplikasi, dan operasional.`,
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-5 pt-28 pb-16 sm:px-10">
      <FadeIn>
        <div className="space-y-3">
          <p className="font-mono text-xs tracking-widest text-[#3d8b6b] uppercase">
            Writing & Notes
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#e8e6d9] sm:text-4xl">
            Blog
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
            Catatan singkat mengenai perancangan sistem informasi, pengujian
            aplikasi, dan pengalaman operasional.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <BlogList posts={blogPosts} />
      </FadeIn>
    </div>
  );
}
