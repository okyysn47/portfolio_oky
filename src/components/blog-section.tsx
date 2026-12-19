"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/portfolio";

export function BlogSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="blog"
      className="relative overflow-hidden bg-[#050505] py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="via-iron absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent to-transparent"
      />

      <div className="section-container relative z-10">
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="bg-ember inline-block h-[2px] w-8 rounded-full" />
              <span className="text-ember text-xs font-bold tracking-[0.25em] uppercase">
                Blog & Notes
              </span>
            </div>
            <h2 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              Recent Writing
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D1D9B8] transition-colors hover:text-white"
          >
            <span>Semua tulisan</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post, idx) => (
            <motion.article
              key={post.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="glass-card group flex h-full flex-col justify-between p-6 hover:border-[#14382a]/80"
              >
                <div>
                  <div className="text-ash flex items-center gap-2 font-mono text-xs">
                    <BookOpen className="h-3.5 w-3.5 text-[#3d8b6b]" />
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#D1D9B8]">
                    {post.title}
                  </h3>
                  <p className="text-ash mt-2.5 text-xs leading-relaxed sm:text-sm">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-xs font-medium text-[#D1D9B8]">
                  <span>{post.tags[0]}</span>
                  <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-1">
                    <span>Baca</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
