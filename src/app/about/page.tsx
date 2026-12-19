import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import okyPortrait from "@/assets/oky-portrait.jpg";
import {
  ArrowUpRight,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
} from "lucide-react";
import { FadeIn, StaggerItem, StaggerList } from "@/components/motion";
import { profile, projects, skillGroups } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `Tentang ${profile.name} — Pendidikan, pengalaman kerja, kompetensi utama, dan publikasi ilmiah.`,
};

export default function AboutPage() {
  const publication = projects.find((p) => p.category === "Publikasi Ilmiah");

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-5 pt-28 pb-16 sm:px-10">
      <FadeIn>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#3d8b6b]">
              <MapPin className="h-3.5 w-3.5" />
              <span>{profile.location}</span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#e8e6d9] sm:text-4xl">
              Tentang Saya
            </h1>
            <p className="max-w-xl text-sm text-zinc-400">
              Ringkasan latar belakang akademik, pengalaman operasional, dan
              kompetensi teknis.
            </p>
          </div>

          <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border-2 border-white/15 bg-[#14382A]/25 shadow-[0_18px_45px_rgba(20,56,42,0.35)] ring-4 ring-[#14382A]/35 sm:h-44 sm:w-44">
            <Image
              src={okyPortrait}
              alt={profile.name}
              fill
              sizes="(max-width: 640px) 160px, 176px"
              className="object-cover object-[50%_22%]"
              placeholder="blur"
              priority
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#050505]/45 via-transparent to-transparent"
            />
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.05}>
        <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          {profile.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-sm leading-relaxed text-zinc-300 sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </section>
      </FadeIn>

      <section className="space-y-4">
        <FadeIn>
          <h2 className="text-lg font-semibold tracking-tight text-[#e8e6d9]">
            Pendidikan
          </h2>
        </FadeIn>
        <FadeIn delay={0.05}>
          <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14382a] text-[#e8e6d9]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#e8e6d9]">
                  {profile.education.degree}
                </h3>
                <p className="text-sm text-zinc-400">
                  {profile.education.institution}
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-zinc-400">
              {profile.education.period}
            </span>
          </div>
        </FadeIn>
      </section>

      <section className="space-y-4">
        <FadeIn>
          <h2 className="text-lg font-semibold tracking-tight text-[#e8e6d9]">
            Proyek & Pengembangan Sistem
          </h2>
        </FadeIn>
        <StaggerList className="space-y-4">
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-[#3d8b6b]" />
                    <h3 className="text-base font-semibold text-[#e8e6d9]">
                      {project.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {project.period}
                  </span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">{project.subtitle}</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3d8b6b]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      <section className="space-y-4">
        <FadeIn>
          <h2 className="text-lg font-semibold tracking-tight text-[#e8e6d9]">
            Kompetensi Utama
          </h2>
        </FadeIn>
        <StaggerList className="grid gap-3 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <StaggerItem key={group.category}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <h3 className="font-mono text-[11px] font-semibold tracking-wider text-[#3d8b6b] uppercase">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-[#e8e6d9]/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      {publication && (
        <section className="space-y-4">
          <FadeIn>
            <h2 className="text-lg font-semibold tracking-tight text-[#e8e6d9]">
              Publikasi Ilmiah
            </h2>
          </FadeIn>
          <FadeIn delay={0.05}>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#14382a] text-[#e8e6d9]">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#e8e6d9]">
                    {publication.title}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {publication.subtitle} · Co-Author: {profile.name}
                  </p>
                  {publication.doi && (
                    <p className="font-mono text-xs text-zinc-500">
                      DOI: {publication.doi}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    {publication.href && (
                      <a
                        href={publication.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400 hover:underline"
                      >
                        <span>Buka Publikasi</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <Link
                      href="/projects"
                      className="text-xs font-medium text-zinc-400 hover:text-[#e8e6d9]"
                    >
                      Lihat di halaman Projects →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>
      )}
    </div>
  );
}
