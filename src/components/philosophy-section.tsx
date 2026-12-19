"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import philosophyBg from "@/assets/philosophy-bg.jpg";

export function PhilosophySection() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });

  const width = useTransform(scrollYProgress, [0, 1], ["46vw", "100vw"]);
  const height = useTransform(scrollYProgress, [0, 1], ["58vh", "100vh"]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const scrimOpacity = useTransform(scrollYProgress, [0, 0.85], [0.4, 0.78]);
  const contentOpacity = useTransform(scrollYProgress, [0.4, 0.9], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.4, 0.9], [28, 0]);

  return (
    <section
      id="introduction"
      ref={containerRef}
      className="relative z-20 flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#050505]"
    >
      <motion.div
        style={
          prefersReduced
            ? { width: "100%", height: "100vh", borderRadius: 0 }
            : { width, height, borderRadius }
        }
        className="relative flex min-w-[88vw] max-w-full items-center justify-center overflow-hidden border border-white/10 bg-[#050505] shadow-[0_20px_60px_rgba(0,0,0,0.85)] md:min-w-0"
      >
        {/* Background illustration uploaded by user */}
        <Image
          src={philosophyBg}
          alt="Digital Information Systems Philosophy"
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-center select-none"
          draggable={false}
          priority
        />

        {/* Dynamic dark emerald scrim for crisp text legibility */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: prefersReduced ? 0.72 : scrimOpacity }}
          className="pointer-events-none absolute inset-0"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(5,10,8,0.55) 0%, rgba(5,5,5,0.88) 100%)",
            }}
          />
        </motion.div>

        {/* Resting title before expansion */}
        {!prefersReduced && (
          <motion.div
            style={{ opacity: titleOpacity }}
            className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center"
          >
            <span className="font-josefin text-3xl font-bold tracking-[0.08em] text-[#D1D9B8] uppercase drop-shadow-[0_4px_32px_rgba(0,0,0,0.9)] sm:text-5xl md:text-6xl">
              The Philosophy
            </span>
            <span className="font-display mt-6 text-[11px] tracking-[0.28em] text-white/75 uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Scroll to Explore
            </span>
          </motion.div>
        )}

        {/* Expanded philosophy statement with refined editorial typography */}
        <motion.div
          style={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: contentOpacity, y: contentY }
          }
          className="relative z-20 mx-auto flex max-w-4xl flex-col items-center justify-center gap-6 px-6 text-center md:gap-8"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#D1D9B8]/50" />
            <span className="font-display text-[11px] font-semibold tracking-[0.38em] text-[#D1D9B8] uppercase drop-shadow-[0_2px_16px_rgba(0,0,0,0.9)] sm:text-xs">
              The Philosophy
            </span>
            <span className="h-[1px] w-8 bg-[#D1D9B8]/50" />
          </div>

          <p className="font-display text-balance text-xl leading-[1.55] font-light tracking-[-0.015em] text-white/95 drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)] sm:text-2xl md:text-[32px] lg:text-[38px]">
            Sistem informasi yang andal lahir dari perpaduan{" "}
            <span className="font-semibold text-[#D1D9B8]">
              ketelitian operasional
            </span>{" "}
            dan{" "}
            <span className="font-semibold text-[#D1D9B8]">
              struktur data yang rapi
            </span>
            . Setiap alur kerja, hak akses, dan pengujian adalah cara memastikan
            teknologi bekerja tepat guna.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
