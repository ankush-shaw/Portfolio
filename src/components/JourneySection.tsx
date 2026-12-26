"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

/**
 * Journey & Achievements Stage:
 * - Background smoothly interpolates dark obsidian -> warm taupe -> sand -> alabaster paper
 * - Incoming/outgoing cards transition with Gaussian blur dissolve (blur 8px -> 0px)
 */
export function JourneySection() {
  const [idx, setIdx] = useState(0);
  const current = ACHIEVEMENTS[idx];

  const prev = () =>
    setIdx((i) => (i - 1 + ACHIEVEMENTS.length) % ACHIEVEMENTS.length);
  const next = () => setIdx((i) => (i + 1) % ACHIEVEMENTS.length);

  return (
    <section
      id="achievements"
      style={{ backgroundColor: current.bg, color: current.fg }}
      className="relative overflow-hidden py-24 transition-colors duration-700 ease-out sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
            <Award className="h-4 w-4 text-[#FF4D1F]" />
            <span style={{ color: current.muted }}>
              Journey &amp; Recognition
            </span>
          </div>

          <span
            className="font-mono text-xs font-semibold tabular-nums"
            style={{ color: current.muted }}
          >
            {current.index}
          </span>
        </div>

        {/* Main Blur-Dissolve Stage */}
        <div className="my-14 grid min-h-[260px] items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, filter: "blur(8px)", y: 14 }}
                animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                exit={{ opacity: 0, filter: "blur(8px)", y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="inline-block rounded-full bg-[#FF4D1F] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFFAF5]">
                  {current.badge} · {current.year}
                </span>

                <h2 className="mt-6 font-serif text-3xl font-light leading-[1.12] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
                  {current.title}
                </h2>

                <p
                  className="mt-5 max-w-2xl text-base leading-relaxed sm:text-lg"
                  style={{ color: current.muted }}
                >
                  {current.detail}
                </p>

                <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D1F]">
                  {current.org}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Controls */}
          <div className="flex flex-col gap-5 lg:col-span-3 lg:items-end">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous achievement"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-current/25 transition hover:border-[#FF4D1F] hover:bg-[#FF4D1F] hover:text-[#FFFAF5] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next achievement"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-current/25 transition hover:border-[#FF4D1F] hover:bg-[#FF4D1F] hover:text-[#FFFAF5] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: current.muted }}>
              Step through to shift canvas
            </p>
          </div>
        </div>

        {/* Selector Dots / Index Bar */}
        <div className="grid grid-cols-2 gap-3 border-t border-current/15 pt-6 sm:grid-cols-5">
          {ACHIEVEMENTS.map((item, i) => {
            const active = i === idx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIdx(i)}
                className={`text-left transition cursor-pointer ${
                  active ? "opacity-100" : "opacity-45 hover:opacity-80"
                }`}
              >
                <div
                  className={`mb-2 h-[2px] w-full transition-colors ${
                    active ? "bg-[#FF4D1F]" : "bg-current/25"
                  }`}
                />
                <p className="font-mono text-[10px] uppercase tracking-[0.12em]">
                  {item.badge}
                </p>
                <p className="mt-0.5 truncate text-xs font-medium">
                  {item.org}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
