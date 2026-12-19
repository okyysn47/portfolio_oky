"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface TextPressureProps {
  text: string;
  textColor?: string;
  minFontSize?: number;
  maxFontSize?: number;
  className?: string;
}

export function TextPressure({
  text,
  textColor = "#D1D9B8",
  minFontSize = 96,
  maxFontSize = 260,
  className = "",
}: TextPressureProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const spansRef = useRef<(HTMLSpanElement | null)[]>([]);

  const mouseRef = useRef({ x: 0, y: 0 });
  const cursorRef = useRef({ x: 0, y: 0 });

  const chars = text.split("");

  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current || !titleRef.current) return;
      const { width: containerW } = containerRef.current.getBoundingClientRect();
      const computed = Math.max(
        minFontSize,
        Math.min(maxFontSize, containerW / (chars.length * 1.15))
      );
      titleRef.current.style.fontSize = `${computed}px`;
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [chars.length, minFontSize, maxFontSize]);

  useEffect(() => {
    const setInitialCursor = () => {
      if (!containerRef.current) return;
      const { left, top, width, height } =
        containerRef.current.getBoundingClientRect();
      const center = { x: left + width / 2, y: top + height / 2 };
      mouseRef.current = { ...center };
      cursorRef.current = { ...center };
    };

    setInitialCursor();

    const handleMouseMove = (e: MouseEvent) => {
      cursorRef.current.x = e.clientX;
      cursorRef.current.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        cursorRef.current.x = e.touches[0].clientX;
        cursorRef.current.y = e.touches[0].clientY;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    let rafId = 0;

    const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      return Math.sqrt(dx * dx + dy * dy);
    };

    const getAttr = (
      distance: number,
      maxDist: number,
      minVal: number,
      maxVal: number
    ) => {
      const ratio = Math.max(0, 1 - distance / maxDist);
      return minVal + Math.pow(ratio, 1.35) * (maxVal - minVal);
    };

    const animate = () => {
      mouseRef.current.x += (cursorRef.current.x - mouseRef.current.x) / 12;
      mouseRef.current.y += (cursorRef.current.y - mouseRef.current.y) / 12;

      if (titleRef.current) {
        const titleRect = titleRef.current.getBoundingClientRect();
        const maxDist = Math.max(220, titleRect.width / 2.1);

        spansRef.current.forEach((span) => {
          if (!span) return;
          if (prefersReduced) {
            span.style.fontVariationSettings = `'wght' 300, 'wdth' 60, 'opsz' 144`;
            return;
          }

          const rect = span.getBoundingClientRect();
          const charCenter = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
          };

          const d = dist(mouseRef.current, charCenter);
          const wght = Math.round(getAttr(d, maxDist, 100, 950));
          const wdth = Math.round(getAttr(d, maxDist, 25, 151));
          const alpha = getAttr(d, maxDist, 0.72, 1);

          span.style.fontVariationSettings = `'wght' ${wght}, 'wdth' ${wdth}, 'opsz' 144`;
          span.style.opacity = alpha.toFixed(3);
        });
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [prefersReduced]);

  return (
    <div
      ref={containerRef}
      className={`relative flex h-full w-full items-center justify-center bg-transparent ${className}`}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap');
      `}</style>
      <h1
        ref={titleRef}
        aria-label={text}
        style={{
          fontFamily: "'Roboto Flex', sans-serif",
          color: textColor,
          lineHeight: 0.9,
          margin: 0,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          userSelect: "none",
          fontWeight: 100,
        }}
      >
        {chars.map((char, i) => (
          <span
            key={`${char}-${i}`}
            ref={(el) => {
              spansRef.current[i] = el;
            }}
            data-char={char}
            style={{
              display: "inline-block",
              color: textColor,
              fontVariationSettings: "'wght' 100, 'wdth' 25, 'opsz' 144",
              willChange: "font-variation-settings, opacity",
            }}
          >
            {char}
          </span>
        ))}
      </h1>
    </div>
  );
}
