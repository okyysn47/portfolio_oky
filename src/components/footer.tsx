"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

const footerLetters = ["O", "K", "Y"];

export function Footer() {
  const prefersReduced = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="font-josefin relative flex flex-col items-center justify-between overflow-hidden border-t border-white/5 bg-[#08080a] pt-10 pb-6 text-white select-none sm:pt-14 sm:pb-8">
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[150px] sm:w-[900px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Giant centered solid white wordmark matching reference footer */}
      <div className="relative z-10 my-auto flex w-full items-center justify-center overflow-visible px-4 pt-2 sm:px-8">
        <h2
          className="flex origin-center scale-y-[0.94] transform-gpu cursor-default flex-nowrap items-center justify-center gap-[0.06em] text-[22vw] leading-[0.95] font-bold tracking-[0.02em] text-white uppercase drop-shadow-[0_10px_50px_rgba(0,0,0,0.5)] select-none sm:text-[19vw] md:text-[18vw]"
          style={{
            WebkitTextStroke: "clamp(2px, 0.35vw, 5px) #ffffff",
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

      {/* Bottom copyright + Back to top */}
      <div className="relative z-10 mx-auto mt-8 flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 pt-5 text-xs text-white/90 sm:mt-10 sm:flex-row sm:px-8">
        <p>© 2026 {profile.name}. All rights reserved.</p>

        <button
          type="button"
          onClick={scrollToTop}
          className="group flex cursor-pointer items-center gap-2.5 text-white/90 transition-colors hover:text-white"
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
