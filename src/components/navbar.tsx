"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { profile } from "@/data/portfolio";

const navItems = [
  { href: "/", label: "HOME", num: "01" },
  { href: "/about", label: "ABOUT", num: "02" },
  { href: "/projects", label: "PROJECTS", num: "03" },
  { href: "/blog", label: "BLOG", num: "04" },
  { href: "/contact", label: "CONTACT", num: "05" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Top fixed header matching .staggered-menu-header */}
      <header className="pointer-events-none fixed top-0 left-0 z-[90] flex w-full items-center justify-between px-4 py-4 sm:px-8 sm:py-6 md:px-14 lg:px-20">
        {/* Top-left stacked editorial brand mark */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={profile.name}
          className="pointer-events-auto group inline-flex flex-col leading-none transition-transform duration-300 hover:scale-105 select-none"
        >
          <span className="font-josefin text-xl font-bold tracking-[-0.04em] text-[#D1D9B8] uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-2xl">
            OKY
          </span>
          <span className="-mt-1 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.22em] text-white/80 uppercase sm:text-[11px]">
            <span>SETIAWAN</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#3d8b6b]" />
          </span>
        </Link>

        {/* Top-right "Dive In +" pill button matching .sm-toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="pointer-events-auto ml-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-[#111114]/75 px-5 py-2.5 text-sm font-medium text-[#e9e9ef] shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-300 hover:border-[#14382a]/80 hover:bg-[#1e1e26]/90"
        >
          <span>{open ? "Close" : "Dive In"}</span>
          <motion.span
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex h-3.5 w-3.5 items-center justify-center"
          >
            {open ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </motion.span>
        </button>
      </header>

      {/* Left-docked staggered menu matching .staggered-menu-wrapper */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[80]">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Pre-layer emerald wipe */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 bottom-0 left-0 w-full bg-[#14382a] lg:w-[clamp(320px,42vw,500px)]"
            />

            {/* Main dark drawer panel */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 bottom-0 left-0 flex w-full flex-col overflow-y-auto border-r border-[#14382a]/30 bg-[#0f0f12] px-6 pt-24 pb-8 shadow-[30px_0_90px_rgba(0,0,0,0.95)] sm:px-12 sm:pt-28 lg:w-[clamp(320px,42vw,500px)]"
            >
              <nav aria-label="Menu navigasi" className="my-auto flex flex-col gap-3">
                {navItems.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -16 }}
                      transition={{
                        duration: 0.38,
                        delay: 0.14 + idx * 0.05,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group relative inline-flex items-start gap-3 pr-8 transition-transform duration-200 hover:translate-x-2"
                      >
                        <span
                          className={`text-3xl font-bold tracking-tight uppercase transition-colors sm:text-5xl ${
                            active
                              ? "text-[#3d8b6b]"
                              : "text-[#d1d9b8] group-hover:text-[#3d8b6b]"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 font-mono text-xs font-medium text-[#3d8b6b]">
                          {item.num}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="mt-auto space-y-3 border-t border-white/10 pt-6"
              >
                <p className="text-xs font-medium tracking-[0.15em] text-[#3d8b6b] uppercase">
                  Contacts
                </p>
                <div className="flex flex-wrap items-center gap-5 text-sm font-medium text-[#b5b5b5]">
                  <a
                    href={`mailto:${profile.email}`}
                    className="transition-colors hover:text-[#D1D9B8]"
                  >
                    Email
                  </a>
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#D1D9B8]"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <Link
                    href="/projects"
                    onClick={() => setOpen(false)}
                    className="transition-colors hover:text-[#D1D9B8]"
                  >
                    Proyek & Publikasi
                  </Link>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
