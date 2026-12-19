"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { projects } from "@/data/portfolio";
import donasiHome from "@/assets/donasi-home.png";
import donasiLayanan from "@/assets/donasi-layanan.png";
import donasiZakat from "@/assets/donasi-zakat.png";
import donasiSedekah from "@/assets/donasi-sedekah.png";

const showcaseSlides = [
  {
    id: "masjid-home",
    image: donasiHome,
    caption: "SI-MAKMUR — Tampilan Depan Donasi & Layanan Masjid Raya An-Nur",
    alt: "Tampilan depan Sistem Informasi Manajemen Layanan dan Donasi Masjid Raya An-Nur Pekanbaru",
  },
  {
    id: "masjid-stats",
    image: donasiLayanan,
    caption: "Statistik Donatur & Program Sosial Terealisasi",
    alt: "Statistik donatur dan program sosial SI-MAKMUR Masjid Raya An-Nur",
  },
  {
    id: "masjid-zakat",
    image: donasiZakat,
    caption: "Modul Kalkulator Zakat Maal & Penghasilan",
    alt: "Halaman Kalkulator Zakat SI-MAKMUR",
  },
  {
    id: "masjid-rbac",
    image: donasiSedekah,
    caption: "Portal Autentikasi & Role-Based Access Control (RBAC)",
    alt: "Halaman Masuk Sistem Informasi Makmur Masjid An-Nur Pekanbaru",
  },
];

export function ProjectsSection() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % showcaseSlides.length);
  const prev = () =>
    setActive(
      (prev) => (prev - 1 + showcaseSlides.length) % showcaseSlides.length
    );

  const slide = showcaseSlides[active];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#050505] pt-20 pb-20 sm:pt-28 sm:pb-28 md:pt-36 md:pb-36"
    >
      <div
        aria-hidden="true"
        className="via-iron absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-15 blur-[150px]"
        style={{
          background: "radial-gradient(circle, #14382A 0%, transparent 70%)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="bg-ember inline-block h-[2px] w-8 rounded-full" />
              <span className="text-ember text-xs font-bold tracking-[0.25em] uppercase">
                Featured Work
              </span>
            </div>
            <h2 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Projects & Publications
            </h2>
            <p className="text-ash mt-3 max-w-xl text-sm md:text-base">
              Sistem informasi berbasis web dan publikasi ilmiah yang dirancang
              berdasarkan kebutuhan operasional nyata.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D1D9B8] transition-colors hover:text-white"
          >
            <span>Lihat semua proyek</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Visual Showcase Slider matching sencruzo.web.app morph-slider */}
        <div className="mb-14 md:mb-20">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/10 bg-[#14382A]/80 px-3 py-1 text-xs font-semibold tracking-wider text-[#D1D9B8] uppercase">
                Showcase
              </span>
              <span className="text-ash text-xs font-medium sm:text-sm">
                Sistem Informasi Manajemen Layanan & Donasi Masjid Raya An-Nur
              </span>
            </div>

            <Link
              href="/demo/donasi-masjid"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#3d8b6b]/40 bg-[#14382A]/60 px-3.5 py-1.5 text-xs font-medium text-[#D1D9B8] transition-colors hover:border-[#3d8b6b] hover:bg-[#14382A]"
            >
              <span>Buka Live Demo</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative mx-auto h-[260px] w-full max-w-[1020px] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] select-none sm:h-[420px] lg:h-[580px]">
            {/* Top-right indicators */}
            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1.5 backdrop-blur-md sm:top-4 sm:right-4">
              {showcaseSlides.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Slide ${idx + 1}: ${item.caption}`}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    idx === active
                      ? "w-5 bg-white"
                      : "w-1.5 bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            {/* Screenshot Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-full w-full"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1020px) 100vw, 1020px"
                  placeholder="blur"
                  className="object-cover object-top"
                  priority={active === 0}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
                />
              </motion.div>
            </AnimatePresence>

            {/* Left / Right Circular Controls */}
            <div className="pointer-events-none absolute top-1/2 right-0 left-0 z-20 flex -translate-y-1/2 justify-between px-3 sm:px-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Slide sebelumnya"
                className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0c0c0e]/60 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-white/50 hover:bg-[#18181c]/80 sm:h-10 sm:w-10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Slide berikutnya"
                className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0c0c0e]/60 text-white backdrop-blur-md transition-all hover:scale-105 hover:border-white/50 hover:bg-[#18181c]/80 sm:h-10 sm:w-10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Bottom-left Caption Pill */}
            <div className="pointer-events-none absolute bottom-3 left-3 z-20 max-w-[calc(100%-24px)] sm:bottom-5 sm:left-5 sm:max-w-[calc(100%-40px)]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={slide.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block rounded-[10px] border border-white/20 bg-black/75 px-3.5 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_8px_24px_rgba(0,0,0,0.6)] backdrop-blur-md sm:px-4 sm:text-[13px]"
                >
                  {slide.caption}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Summary cards matching CV */}
        <div className="grid gap-6 border-t border-white/10 pt-10 md:grid-cols-2">
          {projects.map((proj) => (
            <div
              key={proj.slug}
              className="glass-card flex flex-col justify-between p-6 hover:border-[#14382a]/70"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#14382a]/80 px-3 py-1 font-mono text-[11px] font-medium text-[#D1D9B8]">
                    {proj.category}
                  </span>
                  <span className="font-mono text-xs text-[#8a8a8d]">
                    {proj.period}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-bold text-white">
                  {proj.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#D1D9B8]/80">
                  {proj.subtitle}
                </p>
                <p className="text-ash mt-3 text-sm leading-relaxed">
                  {proj.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-[#b0b0b3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {proj.href ? (
                  proj.href.startsWith("/") ? (
                    <Link
                      href={proj.href}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#D1D9B8] hover:text-white"
                    >
                      <span>Live Demo</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={proj.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#D1D9B8] hover:text-white"
                    >
                      <span>{proj.doi ? "DOI" : "Buka"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )
                ) : (
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#D1D9B8] hover:text-white"
                  >
                    <span>Detail</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
