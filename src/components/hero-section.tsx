"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TextPressure } from "@/components/text-pressure";
import { GhostCursor } from "@/components/ghost-cursor";

const dustParticles = [
  { w: 2.1, top: "12%", left: "8%", emerald: true, dur: 6.2, delay: 0 },
  { w: 1.5, top: "25%", left: "82%", emerald: false, dur: 7.4, delay: 0.6 },
  { w: 2.8, top: "40%", left: "15%", emerald: false, dur: 5.8, delay: 1.2 },
  { w: 1.2, top: "58%", left: "91%", emerald: true, dur: 8.1, delay: 1.8 },
  { w: 2.4, top: "72%", left: "24%", emerald: false, dur: 6.9, delay: 2.4 },
  { w: 1.8, top: "18%", left: "64%", emerald: false, dur: 5.5, delay: 3.0 },
  { w: 2.6, top: "84%", left: "45%", emerald: true, dur: 7.8, delay: 3.6 },
  { w: 1.4, top: "33%", left: "37%", emerald: false, dur: 6.1, delay: 4.2 },
  { w: 2.2, top: "67%", left: "78%", emerald: false, dur: 8.5, delay: 4.8 },
  { w: 1.6, top: "50%", left: "6%", emerald: true, dur: 5.2, delay: 5.4 },
  { w: 2.5, top: "28%", left: "95%", emerald: false, dur: 7.1, delay: 6.0 },
  { w: 1.3, top: "88%", left: "12%", emerald: false, dur: 6.6, delay: 6.6 },
  { w: 2.0, top: "15%", left: "48%", emerald: true, dur: 8.0, delay: 7.2 },
  { w: 1.7, top: "44%", left: "71%", emerald: false, dur: 5.9, delay: 7.8 },
  { w: 2.3, top: "79%", left: "58%", emerald: false, dur: 7.3, delay: 8.4 },
  { w: 1.1, top: "62%", left: "31%", emerald: true, dur: 6.4, delay: 9.0 },
  { w: 2.7, top: "92%", left: "84%", emerald: false, dur: 8.3, delay: 9.6 },
  { w: 1.9, top: "38%", left: "52%", emerald: false, dur: 5.6, delay: 10.2 },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const orbRawX = useMotionValue(0);
  const orbRawY = useMotionValue(0);
  const orbX = useSpring(orbRawX, { stiffness: 70, damping: 22 });
  const orbY = useSpring(orbRawY, { stiffness: 70, damping: 22 });

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.06;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.06;
    orbRawX.set(offsetX);
    orbRawY.set(offsetY);
  };

  const handleSectionMouseLeave = () => {
    orbRawX.set(0);
    orbRawY.set(0);
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#111111] md:h-screen md:min-h-[640px]"
    >
      {/* Vignette radial overlay matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 45%, transparent 30%, #111111 100%)",
        }}
      />

      {/* Emerald ambient glow orb */}
      <motion.div
        aria-hidden="true"
        style={{
          x: prefersReduced ? 0 : orbX,
          y: prefersReduced ? 0 : orbY,
          background:
            "radial-gradient(circle, rgba(20,56,42,0.45) 0%, rgba(20,56,42,0.12) 35%, transparent 70%)",
          filter: "blur(40px)",
        }}
        className="pointer-events-none absolute top-[45%] left-1/2 z-[6] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 sm:h-[550px] sm:w-[550px] md:h-[800px] md:w-[800px]"
      />

      {/* Floating dust particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[8]">
        {dustParticles.map((p, idx) => (
          <div
            key={idx}
            className="absolute rounded-full"
            style={{
              width: `${p.w}px`,
              height: `${p.w}px`,
              background: p.emerald
                ? "rgba(20,56,42,0.75)"
                : "rgba(255,255,255,0.22)",
              top: p.top,
              left: p.left,
              animation: prefersReduced
                ? undefined
                : `float ${p.dur}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Smoky GhostCursor trail matching video reference */}
      <GhostCursor containerRef={heroRef} />

      {/* Top-left micro tagline */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="pointer-events-none relative z-20 px-6 pt-24 sm:px-10 sm:pt-28 md:px-14 lg:px-20"
      >
        <div className="inline-flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.26em] text-white/75 uppercase sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#3d8b6b]" />
          <span>Building Systems Into Reality.</span>
        </div>
      </motion.div>

      {/* Giant centered TextPressure wordmark: OKY + horizontal tracked tagline */}
      <div className="pointer-events-none absolute top-[40%] left-1/2 z-[15] flex w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center px-5 select-none sm:top-[44%]">
        <div className="relative flex h-[110px] w-full max-w-[90vw] scale-y-[1.12] transform-gpu items-center justify-center drop-shadow-[0_0_35px_rgba(20,56,42,0.4)] sm:h-[175px] sm:max-w-[700px] sm:scale-y-[1.15] md:h-[220px] md:max-w-[850px]">
          <TextPressure text="OKY" textColor="#D1D9B8" minFontSize={82} />
        </div>

        {/* Tracked horizontal tagline cutting across center like video reference */}
        <p className="pointer-events-none absolute top-1/2 left-1/2 z-20 w-full -translate-x-1/2 -translate-y-1/2 px-2 text-center font-mono text-[8.5px] font-semibold tracking-[0.2em] whitespace-nowrap text-[#3d8b6b] uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-[11px] sm:tracking-[0.42em]">
          Sistem Informasi · Web &amp; Data Solutions
        </p>
      </div>

      {/* Bottom bar: left bio, center SCROLL indicator, right CTAs */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mt-auto flex w-full flex-col items-start justify-between gap-5 px-5 pb-7 sm:gap-6 sm:px-10 sm:pb-10 md:flex-row md:items-end md:px-14 lg:px-20"
      >
        <p className="max-w-md text-sm leading-relaxed text-[#D1D9B8]/80 sm:text-base">
          Sarjana Sistem Informasi membangun aplikasi web, pengelolaan database,
          dan administrasi operasional yang terstruktur.
        </p>

        {/* Center SCROLL indicator matching video */}
        <a
          href="#introduction"
          className="hidden flex-col items-center gap-2 text-[10px] font-medium tracking-[0.35em] text-white/55 uppercase transition-colors hover:text-[#D1D9B8] lg:flex"
        >
          <span>Scroll</span>
          <span className="h-5 w-[1px] bg-gradient-to-b from-white/50 to-transparent" />
        </a>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#14382a] py-2.5 pr-5 pl-2.5 text-xs font-medium text-[#D1D9B8] transition-all duration-300 hover:bg-[#1c4d3a] sm:text-sm"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/35 text-[#D1D9B8] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
            <span>Explore Work</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>

          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111114]/75 px-5 py-3 text-xs font-medium text-[#e8e8ea] backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/10 sm:text-sm"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
