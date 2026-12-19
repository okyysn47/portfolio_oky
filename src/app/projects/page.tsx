"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { projects } from "@/data/portfolio";
import donasiHome from "@/assets/donasi-home.png";

type CategoryFilter = "Semua" | "Proyek Akademik" | "Publikasi Ilmiah";

const filters: CategoryFilter[] = [
  "Semua",
  "Proyek Akademik",
  "Publikasi Ilmiah",
];

export default function ProjectsPage() {
  const [selected, setSelected] = useState<CategoryFilter>("Semua");

  const filtered =
    selected === "Semua"
      ? projects
      : projects.filter((item) => item.category === selected);

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-5 pt-28 pb-16 sm:px-10">
      <FadeIn>
        <div className="space-y-3">
          <p className="font-mono text-xs tracking-widest text-[#3d8b6b] uppercase">
            Selected Work
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#e8e6d9] sm:text-4xl">
            Projects
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
            Kumpulan proyek akademik pengembangan sistem informasi berbasis web
            serta publikasi ilmiah yang telah saya kerjakan.
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-white/[0.02] p-1">
          {filters.map((filter) => {
            const active = selected === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelected(filter)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-[#e8e6d9]"
                    : "text-zinc-400 hover:text-[#e8e6d9]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#14382a]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>
      </FadeIn>

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14382a]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#e8e6d9]">
                  <Layers className="h-3 w-3" />
                  {project.category}
                </span>
                <span className="font-mono text-xs text-zinc-500">
                  {project.period}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#e8e6d9]">
                {project.title}
              </h2>
              <p className="mt-1 text-sm font-medium text-zinc-400">
                {project.subtitle}
              </p>

              {project.slug === "sistem-informasi-masjid-an-nur" && project.href && (
                <Link
                  href={project.href}
                  className="group relative mt-4 block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-black transition-colors hover:border-[#3d8b6b]/60"
                >
                  <Image
                    src={donasiHome}
                    alt={project.title}
                    fill
                    sizes="(max-width: 896px) 100vw, 840px"
                    placeholder="blur"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
              )}

              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.summary}
              </p>

              <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                <h3 className="font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                  Rincian Pekerjaan & Implementasi
                </h3>
                <ul className="space-y-2 text-sm text-zinc-400">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3d8b6b]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 px-2.5 py-0.5 text-xs text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#e8e6d9] transition-colors hover:border-[#2a7d5c] hover:bg-[#14382a]/60"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}

                  {project.href && (
                    project.href.startsWith("/") ? (
                      <Link
                        href={project.href}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#14382a] px-4 py-1.5 text-xs font-medium text-[#D1D9B8] transition-colors hover:bg-[#1c4d3a]"
                      >
                        <span>Live Demo</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#e8e6d9] transition-colors hover:border-[#2a7d5c] hover:bg-[#14382a]/60"
                      >
                        <span>
                          {project.doi ? `DOI: ${project.doi}` : "Kunjungi Website"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
