"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Search } from "lucide-react";
import type { BlogPost } from "@/data/portfolio";

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string>("Semua");

  const tags = useMemo(() => {
    const allTags = new Set<string>();
    posts.forEach((post) => post.tags.forEach((t) => allTags.add(t)));
    return ["Semua", ...Array.from(allTags)];
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      const matchesTag =
        activeTag === "Semua" || post.tags.includes(activeTag);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTag && matchesQuery;
    });
  }, [posts, query, activeTag]);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari artikel..."
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] py-2.5 pr-4 pl-10 text-sm text-[#e8e6d9] placeholder-zinc-500 transition-colors focus:border-[#2a7d5c] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => {
          const active = activeTag === tag;
          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "bg-[#14382a] text-[#e8e6d9]"
                  : "border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-[#e8e6d9]"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            filtered.map((post) => (
              <motion.article
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all hover:border-[#2a7d5c]/70 hover:bg-white/[0.04]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-[#3d8b6b]" />
                      {post.date}
                    </span>
                    <span className="font-mono">{post.readTime}</span>
                  </div>

                  <h2 className="mt-3 text-lg font-semibold tracking-tight text-[#e8e6d9] transition-colors group-hover:text-white">
                    {post.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-zinc-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#e8e6d9]">
                      <span>Baca</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="rounded-2xl border border-dashed border-white/15 p-8 text-center text-sm text-zinc-400"
            >
              Tidak ada artikel yang cocok dengan pencarian.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
