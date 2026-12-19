"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    let frame = 0;
    const totalFrames = 36;
    const timer = window.setInterval(() => {
      frame += 1;
      const progress = Math.min(100, Math.round((frame / totalFrames) * 100));
      setCount(progress);

      if (frame >= totalFrames) {
        window.clearInterval(timer);
        window.setTimeout(() => setVisible(false), 220);
      }
    }, 28);

    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  if (prefersReduced) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] px-6 select-none"
        >
          <div className="flex flex-col items-center">
            <span className="font-display text-6xl leading-none font-extrabold tracking-tight text-white tabular-nums sm:text-7xl">
              {count}
            </span>

            <span className="font-display mt-4 pl-[0.42em] text-[11px] font-medium tracking-[0.42em] text-[#8a8a8d] uppercase sm:text-xs">
              PORTFOLIO OKY
            </span>

            <div className="mt-4 h-[1.5px] w-48 overflow-hidden bg-white/15 sm:w-56">
              <div
                className="h-full origin-left bg-gradient-to-r from-[#14382a] via-[#3d8b6b] to-[#D1D9B8] transition-transform duration-75"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
