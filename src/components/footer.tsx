"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/portfolio";

const footerLetters = ["O", "K", "Y"];

const footerNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/demo/donasi-masjid", label: "Live Demo" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative flex flex-col items-center justify-between overflow-hidden border-t border-white/10 bg-[#08080a] pt-12 pb-8 text-white select-none sm:pt-16 sm:pb-10">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[320px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[150px] sm:w-[960px]"
        style={{
          background:
            "radial-gradient(circle, rgba(20,56,42,0.45) 0%, rgba(255,255,255,0.05) 45%, transparent 72%)",
        }}
      />

      {/* Giant centered solid white wordmark: OKY */}
      <div className="font-josefin relative z-10 flex w-full items-center justify-center overflow-visible px-4 sm:px-8">
        <h2
          className="flex origin-center scale-y-[0.94] transform-gpu cursor-default flex-nowrap items-center justify-center gap-[0.06em] text-[22vw] leading-[0.92] font-bold tracking-[0.02em] text-white uppercase drop-shadow-[0_10px_50px_rgba(0,0,0,0.5)] select-none sm:text-[18vw] md:text-[15vw]"
          style={{
            WebkitTextStroke: "clamp(2px, 0.32vw, 5px) #ffffff",
            paintOrder: "stroke fill",
          }}
        >
          {footerLetters.map((letter, idx) => (
            <span
              key={letter}
              className="inline-block overflow-hidden px-1 pt-2 pb-1 sm:px-2 sm:pt-3 sm:pb-2"
            >
              <motion.span
                initial={prefersReduced ? false : { y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -10 }}
                className="inline-block transform-gpu text-white"
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </h2>
      </div>

      {/* Structured Footer Info Columns */}
      <div className="relative z-10 mx-auto mt-10 grid w-full max-w-7xl gap-10 border-t border-white/10 px-6 pt-10 sm:mt-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-12">
        {/* Identity & Availability */}
        <div className="space-y-4 lg:col-span-5">
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-[#D1D9B8]">
              {profile.name}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {profile.headline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#3d8b6b]" />
              <span>{profile.location}, Indonesia</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{profile.availability}</span>
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="space-y-3 lg:col-span-3">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-[#3d8b6b] uppercase">
            Navigation
          </p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-zinc-400 sm:text-sm">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#D1D9B8]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Links */}
        <div className="space-y-3 lg:col-span-4">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-[#3d8b6b] uppercase">
            Connect
          </p>
          <div className="space-y-2.5 text-xs text-zinc-400 sm:text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 transition-colors hover:text-[#D1D9B8]"
            >
              <Mail className="h-3.5 w-3.5 text-[#3d8b6b]" />
              <span>{profile.email}</span>
            </a>
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-[#D1D9B8]"
            >
              <Phone className="h-3.5 w-3.5 text-[#3d8b6b]" />
              <span>{profile.phone}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href="https://github.com/okyysn47"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#D1D9B8]"
            >
              <span>GitHub (@okyysn47)</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom copyright + Back to top */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 pt-6 text-xs text-zinc-400 sm:flex-row sm:px-8">
        <p>© 2026 {profile.name}. All rights reserved.</p>

        <button
          type="button"
          onClick={scrollToTop}
          className="group flex cursor-pointer items-center gap-2.5 text-zinc-300 transition-colors hover:text-white"
        >
          <span>Back to top</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/35 group-hover:bg-white/10">
            <ArrowUp className="h-3 w-3" />
          </span>
        </button>
      </div>
    </footer>
  );
}
