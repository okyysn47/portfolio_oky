"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import okyPortrait from "@/assets/oky-portrait.jpg";
import {
  motion,
  type MotionStyle,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, GraduationCap } from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import {
  AdminDataLogo,
  ExcelLogo,
  LaravelLogo,
  MySqlLogo,
  OperationalSopLogo,
  PowerPointLogo,
  QaTestingLogo,
  SystemAnalysisLogo,
  WordLogo,
} from "@/components/skill-logos";

const coreCompetencies = [
  {
    name: "Laravel & MySQL (Web & Database)",
    pct: 88,
    logos: [
      { id: "laravel", label: "Laravel", Icon: LaravelLogo },
      { id: "mysql", label: "MySQL", Icon: MySqlLogo },
    ],
  },
  {
    name: "Analisis Sistem & SDLC Waterfall",
    pct: 86,
    logos: [{ id: "sdlc", label: "System Analysis", Icon: SystemAnalysisLogo }],
  },
  {
    name: "Black Box Testing & RBAC",
    pct: 85,
    logos: [{ id: "qa", label: "Black Box Testing", Icon: QaTestingLogo }],
  },
  {
    name: "Administrasi, Data Entry & Stok",
    pct: 92,
    logos: [{ id: "admin", label: "Data Entry", Icon: AdminDataLogo }],
  },
  {
    name: "Microsoft Office (Word, Excel, PPT)",
    pct: 90,
    logos: [
      { id: "word", label: "Microsoft Word", Icon: WordLogo },
      { id: "excel", label: "Microsoft Excel", Icon: ExcelLogo },
      { id: "ppt", label: "Microsoft PowerPoint", Icon: PowerPointLogo },
    ],
  },
  {
    name: "Operasional & Kepatuhan SOP",
    pct: 92,
    logos: [{ id: "sop", label: "Operasional SOP", Icon: OperationalSopLogo }],
  },
];

const softSkillsBars = [
  { name: "Ketelitian & Manajemen Waktu", pct: 94 },
  { name: "Komunikasi & Pelayanan Pelanggan", pct: 90 },
  { name: "Kerja Sama Tim & Koordinasi", pct: 90 },
  { name: "Problem Solving & Adaptasi", pct: 88 },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();
  const publication = projects.find((p) => p.category === "Publikasi Ilmiah");

  const ribbonRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ribbonRef,
    offset: ["start 88%", "center 45%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.45,
  });

  const card1X = useTransform(smoothProgress, [0, 0.45], [-48, 0]);
  const card1Opacity = useTransform(smoothProgress, [0, 0.35], [0.25, 1]);

  const card2SlideX = useTransform(smoothProgress, [0.15, 0.96], [-540, 0]);
  const card2Opacity = useTransform(smoothProgress, [0.15, 0.65], [0, 1]);
  const card2Translate = useMotionTemplate`${card2SlideX}px`;

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#050505] pt-14 pb-20 md:pt-20 md:pb-28"
    >
      {/* Top gradient divider matching reference */}
      <div
        aria-hidden="true"
        className="via-iron absolute top-0 right-0 left-0 h-[1px] bg-gradient-to-r from-transparent to-transparent"
      />

      {/* Header block */}
      <div className="section-container relative z-10">
        <div className="mb-8 md:mb-12">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="bg-ember inline-block h-[2px] w-8 rounded-full" />
            <span className="text-ember text-xs font-bold tracking-[0.25em] uppercase">
              About Me
            </span>
          </div>

          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center md:gap-12">
            <div className="max-w-xl">
              <h2 className="text-3xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-white via-[#80b39e] to-[#14382A] bg-clip-text text-transparent">
                  {profile.name}
                </span>
              </h2>
              <p className="text-ash mt-3 text-xs tracking-wide sm:text-sm">
                {profile.education.degree} • {profile.education.institution} (
                {profile.education.period})
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#D1D9B8] transition-colors hover:text-white"
              >
                <span>Profil lengkap</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 flex flex-shrink-0 items-center justify-center sm:mt-0 sm:justify-end sm:pr-4 md:pr-8 lg:pr-12"
            >
              <div className="relative h-48 w-48 overflow-hidden rounded-full border-2 border-white/15 bg-[#14382A]/25 shadow-[0_24px_60px_rgba(20,56,42,0.4)] ring-4 ring-[#14382A]/35 sm:h-60 sm:w-60 md:h-72 md:w-72">
                <Image
                  src={okyPortrait}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 640px) 192px, (max-width: 768px) 240px, 288px"
                  className="object-cover object-[50%_22%]"
                  placeholder="blur"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Signature overlapping rounded-r-full ribbon cards: Technical Execution slides out behind Career Objective on scroll */}
      <div
        ref={ribbonRef}
        className="no-scrollbar relative mb-16 w-full overflow-hidden px-4 sm:px-6 md:mb-24 md:overflow-visible md:px-0"
      >
        <div className="relative flex flex-col items-stretch gap-4 md:flex-row md:gap-0">
          {/* Card 1: Emerald #14382A */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { x: card1X, opacity: card1Opacity }
            }
            className="relative z-20 flex min-h-[210px] w-full flex-shrink-0 flex-col justify-center rounded-2xl bg-[#14382A] px-6 py-7 will-change-transform select-none sm:px-8 sm:py-8 md:min-h-[320px] md:w-[460px] md:rounded-l-none md:rounded-r-full md:py-14 md:pr-20 md:pl-12 lg:w-[540px] lg:pl-16 xl:w-[590px]"
          >
            <h3 className="font-cursive mb-2.5 text-2xl leading-snug font-bold tracking-wide text-white italic sm:text-3xl md:text-[42px] lg:text-[46px]">
              Career Objective
            </h3>
            <p className="text-sm leading-relaxed font-normal text-white/95 sm:text-[15px] md:text-base">
              {profile.aboutParagraphs[0]}
            </p>
          </motion.div>

          {/* Card 2: Crisp White #FFFFFF sliding out from behind Card 1 as user scrolls down */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : ({
                    opacity: card2Opacity,
                    "--slide-x": card2Translate,
                  } as unknown as MotionStyle)
            }
            className="relative z-10 flex min-h-[210px] w-full flex-shrink-0 flex-col justify-center rounded-2xl bg-white px-6 py-7 will-change-transform select-none sm:px-8 sm:py-8 md:-ml-52 md:min-h-[320px] md:w-[660px] md:rounded-l-none md:rounded-r-full md:py-14 md:pr-14 md:pl-64 md:[transform:translate3d(var(--slide-x),0,0)] lg:-ml-64 lg:w-[780px] lg:pl-76 xl:w-[880px]"
          >
            <h3 className="font-cursive mb-2.5 text-2xl leading-snug font-bold tracking-wide text-[#121215] italic sm:text-3xl md:text-[42px] lg:text-[46px]">
              Technical Execution
            </h3>
            <p className="text-sm leading-relaxed font-normal text-[#2a2a2e] sm:text-[15px] md:text-base">
              {profile.aboutParagraphs[1]}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Skills & Education 2-column grid matching reference */}
      <div className="section-container relative z-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Core Competencies Progress Bars */}
        <div className="glass-card p-6 sm:p-8 lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <span className="text-xs font-semibold tracking-widest text-white uppercase">
              Proficiency
            </span>
          </div>
          <h3 className="mb-6 text-2xl font-bold tracking-tight text-white">
            MySkillS
          </h3>

          <div className="space-y-5">
            {coreCompetencies.map((skill, idx) => (
              <div key={skill.name} className="group">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex shrink-0 items-center gap-1.5">
                      {skill.logos.map(({ id, label, Icon }) => (
                        <span
                          key={id}
                          title={label}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/60 p-1.5 shadow-sm transition-colors group-hover:border-white/35"
                        >
                          <Icon className="h-full w-full" />
                        </span>
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-white transition-colors group-hover:text-[#D1D9B8]">
                      {skill.name}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold text-white/80">
                    {skill.pct}%
                  </span>
                </div>

                <div className="relative h-2 w-full overflow-hidden rounded-full bg-white/10 p-[1px]">
                  <motion.div
                    initial={prefersReduced ? { width: `${skill.pct}%` } : { width: "0%" }}
                    whileInView={{ width: `${skill.pct}%` }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.8,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#14382A] via-[#1c4d3a] to-[#D1D9B8] shadow-[0_0_12px_rgba(20,56,42,0.4)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Education + Soft Skills */}
        <div className="space-y-8 lg:col-span-5">
          <div className="glass-card p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-semibold tracking-widest text-white uppercase">
                Academic Background
              </span>
            </div>
            <h3 className="mb-6 text-2xl font-bold tracking-tight text-white">
              Education & Publication
            </h3>

            <div className="space-y-4">
              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-all hover:border-[#14382a]/60">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <h4 className="flex items-center gap-2 text-base font-bold text-white">
                    <GraduationCap className="h-4 w-4 text-[#3d8b6b]" />
                    <span>{profile.education.degree}</span>
                  </h4>
                  <span className="rounded-full border border-[#3d8b6b]/30 bg-[#14382a]/40 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#D1D9B8]">
                    {profile.education.period}
                  </span>
                </div>
                <p className="text-xs text-[#8a8a8d]">
                  {profile.education.institution} — Fokus pengembangan sistem
                  informasi, basis data, dan analisis sistem.
                </p>
              </div>

              {publication && (
                <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-all hover:border-[#14382a]/60">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">
                      Jurnal CoSciTech (Co-Author)
                    </h4>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#8a8a8d]">
                      2023
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#8a8a8d]">
                    {publication.title} — Vol. 4 No. 2 (hlm. 341–348).
                  </p>
                  {publication.href && (
                    <a
                      href={publication.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#D1D9B8] hover:underline"
                    >
                      <span>DOI: {publication.doi}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="glass-card p-6 sm:p-8">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-xs font-semibold tracking-widest text-white uppercase">
                Interpersonal
              </span>
            </div>
            <h3 className="mb-6 text-2xl font-bold tracking-tight text-white">
              Soft Skills
            </h3>

            <div className="space-y-4">
              {softSkillsBars.map((item, idx) => (
                <div key={item.name}>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-sm font-medium text-white">
                      {item.name}
                    </span>
                    <span className="text-ember font-mono font-bold">
                      {item.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={
                        prefersReduced ? { width: `${item.pct}%` } : { width: "0%" }
                      }
                      whileInView={{ width: `${item.pct}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.75,
                        delay: idx * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-[#14382A] via-[#1c4d3a] to-[#D1D9B8]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
