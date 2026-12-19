"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  grow: number;
  hue: "emerald" | "mint" | "cream";
}

export function GhostCursor({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const particles: SmokeParticle[] = [];
    let lastX: number | null = null;
    let lastY: number | null = null;

    const spawnBurst = (x: number, y: number, dx: number, dy: number) => {
      const speed = Math.min(4, Math.hypot(dx, dy) * 0.05);
      const count = 3;
      const hues: SmokeParticle["hue"][] = ["emerald", "mint", "cream"];

      for (let i = 0; i < count; i++) {
        particles.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 0.9 - dx * 0.015,
          vy: (Math.random() - 0.5) * 0.9 - 0.35 - dy * 0.015,
          radius: 42 + Math.random() * 44 + speed * 8,
          alpha: 0.22 + Math.random() * 0.14,
          decay: 0.0045 + Math.random() * 0.003,
          grow: 0.8 + Math.random() * 0.7,
          hue: hues[i % hues.length],
        });
      }

      if (particles.length > 90) {
        particles.splice(0, particles.length - 90);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      ) {
        lastX = null;
        lastY = null;
        return;
      }

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dx = lastX !== null ? x - lastX : 0;
      const dy = lastY !== null ? y - lastY : 0;

      spawnBurst(x, y, dx, dy);
      lastX = x;
      lastY = y;
    };

    window.addEventListener("mousemove", handleMove, { passive: true });

    let rafId = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "screen";

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.radius += p.grow;
        p.alpha -= p.decay;

        if (p.alpha <= 0.005) {
          particles.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        if (p.hue === "emerald") {
          grad.addColorStop(0, `rgba(28, 107, 77, ${p.alpha})`);
          grad.addColorStop(0.45, `rgba(20, 56, 42, ${p.alpha * 0.65})`);
          grad.addColorStop(1, "rgba(20, 56, 42, 0)");
        } else if (p.hue === "mint") {
          grad.addColorStop(0, `rgba(61, 139, 107, ${p.alpha * 0.9})`);
          grad.addColorStop(0.5, `rgba(28, 77, 58, ${p.alpha * 0.45})`);
          grad.addColorStop(1, "rgba(20, 56, 42, 0)");
        } else {
          grad.addColorStop(0, `rgba(209, 217, 184, ${p.alpha * 0.55})`);
          grad.addColorStop(0.45, `rgba(61, 139, 107, ${p.alpha * 0.35})`);
          grad.addColorStop(1, "rgba(20, 56, 42, 0)");
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
    };
  }, [containerRef, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[10] hidden h-full w-full sm:block"
    />
  );
}
