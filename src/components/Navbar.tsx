"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { CAPABILITIES, PROJECTS, PROFILE } from "@/data/portfolio";
import { useContactModal } from "./ContactModal";
import { useScrollLock } from "@/lib/useScrollLock";

const NAV_LINKS = [
  { id: "home", num: "01", label: "Home" },
  { id: "about", num: "02", label: "About" },
  { id: "work", num: "03", label: "Work" },
  { id: "capabilities", num: "04", label: "Stack" },
  { id: "achievements", num: "05", label: "Journey" },
  { id: "labs", num: "06", label: "Labs" },
];

/**
 * Floating Minimal Frosted Capsule Navbar (Acid-Lime Edition)
 * - At top (scrollY = 0): open borderless bar over Hero w/ sleek center section pill
 * - On scroll: smoothly morphs into a single translucent frosted dark glass capsule
 * - Includes centered Work / Stack ⌄ (mega-dropdown w/ live preview) / About / Journey / Labs
 * - Keeps Acid-Lime circular AS badge, `Let's build it` pill & staggered 2-line toggle
 */
export function Navbar() {
  const { openModal } = useContactModal();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoverCap, setHoverCap] = useState(0);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useScrollLock(menuOpen);

  const openMega = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 160);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const pillActive = scrolled && !menuOpen;
  const darkInkBar = !scrolled && !menuOpen;
  const previewProject = PROJECTS[hoverCap % PROJECTS.length];

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 z-50 px-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-7 ${
          pillActive ? "top-3 sm:top-4" : "top-4 sm:top-5"
        }`}
      >
        <div
          className={`pointer-events-auto mx-auto flex h-[58px] items-center justify-between rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-[62px] ${
            pillActive
              ? "max-w-[1060px] border border-white/15 bg-ink/78 pl-2.5 pr-3 shadow-[0_18px_46px_-18px_rgba(0,0,0,0.48)] backdrop-blur-2xl"
              : "max-w-[1640px] border border-transparent bg-transparent px-1 sm:px-3"
          }`}
        >
          {/* Left: Circular Monogram + bold ankush.dev */}
          <Link
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="group flex shrink-0 items-center gap-2.5 pr-2"
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold transition-all duration-300 group-hover:rotate-12 sm:h-10 sm:w-10 ${
                darkInkBar
                  ? "bg-ink text-acc ring-2 ring-ink/15"
                  : "bg-acc text-acc-fg shadow-[0_0_20px_-4px_var(--acc)]"
              }`}
            >
              {PROFILE.initials}
            </span>
            <span className="font-display text-[15px] tracking-[-0.02em] sm:text-[17px]">
              <span
                className={`font-bold transition-colors duration-300 ${
                  darkInkBar ? "text-ink" : "text-paper"
                }`}
              >
                {PROFILE.firstName.toLowerCase()}
              </span>
              <span
                className={`font-normal transition-colors duration-300 ${
                  darkInkBar ? "text-ink/65" : "text-paper/75"
                }`}
              >
                .dev
              </span>
            </span>
          </Link>

          {/* Center: Section Links + Stack Mega-Dropdown (hidden on mobile / menu open) */}
          {!menuOpen && (
            <nav
              aria-label="Global navigation"
              className={`relative hidden items-center gap-0.5 rounded-full px-2 py-1.5 transition-all duration-500 md:flex ${
                pillActive
                  ? "border border-transparent bg-transparent"
                  : "border border-white/14 bg-ink/78 shadow-[0_14px_34px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              }`}
            >
              <a
                href="#about"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-paper/90 transition hover:bg-white/10 hover:text-acc"
              >
                About
              </a>
              <a
                href="#work"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-paper/90 transition hover:bg-white/10 hover:text-acc"
              >
                Work
              </a>

              {/* Capabilities Mega-Dropdown (hover bridge + close delay = never drops out!) */}
              <div
                className="relative"
                onMouseEnter={openMega}
                onMouseLeave={scheduleCloseMega}
              >
                <button
                  type="button"
                  onClick={() => setMegaOpen((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-paper/90 transition hover:bg-white/10 hover:text-acc cursor-pointer"
                >
                  Stack{" "}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      megaOpen ? "rotate-180 text-acc" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      onMouseEnter={openMega}
                      onMouseLeave={scheduleCloseMega}
                      className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4"
                    >
                      <div className="overflow-hidden rounded-[22px] border border-white/14 bg-ink/92 p-4 text-paper shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
                      <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-7 space-y-1">
                          {CAPABILITIES.map((cap, i) => (
                            <a
                              key={cap.id}
                              href="#capabilities"
                              onMouseEnter={() => setHoverCap(i)}
                              onClick={() => setMegaOpen(false)}
                              className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                                hoverCap === i
                                  ? "bg-white/10 text-paper"
                                  : "text-paper/65 hover:text-paper"
                              }`}
                            >
                              <div>
                                <p className="text-xs font-semibold">
                                  <span className="mr-2 font-mono text-[10px] text-acc">
                                    {cap.index}
                                  </span>
                                  {cap.title}
                                </p>
                                <p className="text-[11px] text-paper/55">
                                  {cap.tagline}
                                </p>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-acc opacity-75" />
                            </a>
                          ))}
                        </div>
                        <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-acc/20 bg-acc/10 p-3">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-ink">
                            <Image
                              src={previewProject.image}
                              alt={previewProject.title}
                              fill
                              sizes="220px"
                              className="object-cover"
                            />
                          </div>
                          <div className="mt-3">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-acc">
                              Featured
                            </p>
                            <p className="font-display text-sm font-bold text-paper">
                              {previewProject.title}
                            </p>
                          </div>
                        </div>
                      </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#achievements"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-paper/90 transition hover:bg-white/10 hover:text-acc"
              >
                Journey
              </a>
              <a
                href="#labs"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-paper/90 transition hover:bg-white/10 hover:text-acc"
              >
                Labs
              </a>
            </nav>
          )}

          {/* Right: Acid-Lime CTA Pill + Staggered 2-Line Menu Toggle (= <-> ×) */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openModal("project");
              }}
              className="group relative inline-flex h-10 items-center justify-center overflow-hidden rounded-full bg-acc px-4 text-xs font-bold tracking-[-0.01em] text-acc-fg transition duration-300 hover:bg-acc-soft hover:shadow-[0_0_26px_-4px_var(--acc)] cursor-pointer sm:h-11 sm:px-5 sm:text-[13px]"
            >
              <span className="relative inline-block overflow-hidden leading-[1.2]">
                <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                  Let&apos;s build it
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-full block w-full transition-transform duration-300 ease-out group-hover:-translate-y-full"
                >
                  Let&apos;s build it
                </span>
              </span>
            </button>

            {/* Staggered 2-Line Toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 cursor-pointer ${
                darkInkBar
                  ? "text-ink hover:bg-ink/8"
                  : "text-paper hover:bg-white/10"
              }`}
            >
              <span
                className={`absolute right-2 h-[2px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "w-5 translate-y-0 rotate-45"
                    : "w-6 -translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute right-2 h-[2px] rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "w-5 translate-y-0 -rotate-45"
                    : "w-4 translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Frosted Dark Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.96 }}
            animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
            exit={{ clipPath: "inset(0 0 100% 0)", opacity: 0.96 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="fixed inset-0 z-[45] flex flex-col justify-between overflow-y-auto overscroll-contain bg-ink px-6 pb-8 pt-24 text-paper sm:px-12 sm:pt-28"
          >
            <nav
              aria-label="Full navigation"
              className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col justify-center divide-y divide-white/10"
            >
              {NAV_LINKS.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.08 + i * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex items-baseline justify-between py-4 transition hover:text-acc sm:py-5"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-mono text-xs text-acc">
                      {item.num}
                    </span>
                    <span className="font-serif text-4xl font-light tracking-[-0.02em] transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 opacity-40 transition-all duration-300 group-hover:rotate-45 group-hover:text-acc group-hover:opacity-100" />
                </motion.a>
              ))}
            </nav>

            <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">
              <span>
                {PROFILE.fullName} · {PROFILE.location}
              </span>
              <div className="flex items-center gap-5">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 transition hover:text-acc"
                  >
                    {s.label} <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
