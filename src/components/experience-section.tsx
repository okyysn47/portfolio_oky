"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#050505] py-24 md:py-36"
    >
      <div
        aria-hidden="true"
        className="via-iron absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="bg-ember pointer-events-none absolute top-1/3 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full opacity-15 blur-[150px]"
      />

      <div className="section-container relative z-10">
        <div className="mb-14 flex flex-col justify-between gap-4 md:mb-20 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="bg-ember inline-block h-[2px] w-8 rounded-full" />
              <span className="text-ember inline-block text-xs font-bold tracking-[0.25em] uppercase">
                Project Journey
              </span>
            </div>
            <h2 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              What I&apos;ve Built
            </h2>
            <p className="text-ash mt-4 max-w-xl text-base leading-relaxed font-normal md:text-lg">
              Rincian pengembangan sistem informasi berbasis web, perancangan
              database, implementasi hak akses, pengujian, hingga publikasi
              ilmiah.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D1D9B8] transition-colors hover:text-white"
          >
            <span>Semua detail proyek</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mx-auto max-w-4xl space-y-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between gap-6 border-b border-white/10 pb-12 transition-colors duration-300 last:border-b-0 md:flex-row md:items-start md:gap-12"
            >
              <div className="flex-shrink-0 md:w-1/3">
                <span className="text-ash mb-1 block font-mono text-xs font-medium tracking-wider">
                  {project.period}
                </span>
                <span className="block font-mono text-sm font-semibold tracking-wider text-white uppercase">
                  {project.subtitle}
                </span>
                <span className="mt-2 inline-block rounded-full border border-white/10 bg-[#14382a]/60 px-2.5 py-0.5 font-mono text-[11px] text-[#D1D9B8]">
                  {project.category}
                </span>
              </div>

              <div className="md:w-2/3">
                <h3 className="group-hover:text-cloud mb-3 text-2xl font-bold tracking-tight text-white transition-colors sm:text-3xl">
                  {project.title}
                </h3>
                <p className="text-ash mb-5 text-sm leading-relaxed">
                  {project.summary}
                </p>

                <ul className="space-y-2.5">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-silver flex items-start gap-3 text-sm font-normal"
                    >
                      <span className="text-ember mt-0.5 text-xs font-bold">
                        ▸
                      </span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-0.5 text-[11px] text-[#b0b0b3]"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.href && (
                    project.href.startsWith("/") ? (
                      <Link
                        href={project.href}
                        className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#D1D9B8] hover:underline"
                      >
                        <span>Live Demo</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#D1D9B8] hover:underline"
                      >
                        <span>{project.doi ? `DOI: ${project.doi}` : "Buka"}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
