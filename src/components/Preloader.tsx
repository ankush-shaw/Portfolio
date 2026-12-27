"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import {
  StickerCodeTag3D,
  StickerRocket3D,
  StickerSparkle3D,
} from "./KineticStickers";

const STATUS_STEPS = [
  "Initializing canvas",
  "Warming up interactions",
  "Ready to ship",
];

const STARBURST_PATH =
  "M50 0 L57.8 20.9 L75 6.7 L71.2 28.8 L93.3 25 L79.1 42.2 L100 50 L79.1 57.8 L93.3 75 L71.2 71.2 L75 93.3 L57.8 79.1 L50 100 L42.2 79.1 L25 93.3 L28.8 71.2 L6.7 75 L20.9 57.8 L0 50 L20.9 42.2 L6.7 25 L28.8 28.8 L25 6.7 L42.2 20.9 Z";

/**
 * Studio-Grade Carbon Obsidian + Electric Acid-Lime Preloader
 * - Masked baseline wordmark reveal ("ANKUSH.shaw") with spinning starburst
 * - Live eased numeric counter (000 -> 100) + full-width Acid-Lime progress bar
 * - Subtle bobbing corner 3D stickers + live status ticks
 * - Dual-layer upward curtain wipe unveiling the bright Acid-Lime Hero!
 */
export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [pct, setPct] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (sessionStorage.getItem("ankush_preloader_seen")) return;
      sessionStorage.setItem("ankush_preloader_seen", "1");
      setVisible(true);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  // Separate effect keyed on `visible` so React Strict Mode's double-mount
  // ALWAYS restarts the counter rAF and exitTimer instead of freezing at 000%!
  useEffect(() => {
    if (!visible) return;

    const durationMs = 1450;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      setPct(val);

      if (val >= 72) setStatusIdx(2);
      else if (val >= 36) setStatusIdx(1);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    const exitTimer = setTimeout(() => {
      setVisible(false);
    }, durationMs + 180);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(exitTimer);
    };
  }, [visible]);

  const firstLetters = PROFILE.firstName.split("");
  const lastWord = `.${PROFILE.lastName.toLowerCase()}`;

  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
        >
          {/* Trailing Acid-Lime Curtain Wipe (sweeps up right after Obsidian) */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.62, delay: 0.09, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-0 bg-acc"
          />

          {/* Main Carbon Obsidian Stage */}
          <motion.div
            initial={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.56, ease: [0.76, 0, 0.24, 1] }}
            className="dot-matrix-dark relative flex h-full w-full flex-col justify-between bg-ink p-6 text-paper sm:p-10"
          >
            {/* Soft Ambient Acid-Lime Glow Behind Wordmark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-acc/14 blur-[110px] sm:h-[520px] sm:w-[520px]"
            />

            {/* Floating Mini 3D Stickers in Outer Corners */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -18 }}
              animate={{ opacity: 1, scale: 1, rotate: -10, y: [0, -8, 0] }}
              transition={{
                opacity: { duration: 0.35, delay: 0.2 },
                scale: { duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 2.8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none absolute left-7 top-24 hidden w-[76px] sm:block lg:left-14 lg:w-[92px]"
            >
              <StickerCodeTag3D />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: 16 }}
              animate={{ opacity: 1, scale: 1, rotate: 12, y: [0, -10, 0] }}
              transition={{
                opacity: { duration: 0.35, delay: 0.28 },
                scale: { duration: 0.45, delay: 0.28, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none absolute right-8 top-24 w-[48px] sm:right-14 sm:w-[64px]"
            >
              <StickerSparkle3D />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.4, x: -16, y: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0, y: [0, -9, 0] }}
              transition={{
                opacity: { duration: 0.35, delay: 0.32 },
                scale: { duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] },
                y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none absolute bottom-32 right-7 hidden w-[70px] sm:block lg:right-16 lg:w-[86px]"
            >
              <StickerRocket3D />
            </motion.div>

            {/* Top Bar */}
            <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] sm:text-[11px]">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2.5"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-acc font-display text-xs font-extrabold text-acc-fg shadow-[0_0_20px_-4px_var(--acc)]">
                  {PROFILE.initials}
                </span>
                <span className="text-paper/90">{PROFILE.brand}</span>
              </motion.div>

              <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08 }}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-paper/75"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-acc" />
                {PROFILE.availabilityShort}
              </motion.span>
            </div>

            {/* Centerpiece Wordmark */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              {/* Spinning Acid-Lime Starburst Badge */}
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{
                  scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                }}
                className="mb-4 h-9 w-9 text-acc sm:mb-5 sm:h-11 sm:w-11"
              >
                <svg viewBox="0 0 100 100" fill="currentColor" className="h-full w-full">
                  <path d={STARBURST_PATH} />
                </svg>
              </motion.div>

              {/* Staggered Per-Letter Masked Baseline Reveal */}
              <div className="flex flex-wrap items-baseline justify-center font-display text-[clamp(3.1rem,11vw,8.6rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em]">
                {firstLetters.map((ch, i) => (
                  <span
                    key={`${ch}-${i}`}
                    className="inline-block overflow-hidden pb-[0.06em] -mb-[0.06em]"
                  >
                    <motion.span
                      initial={{ y: "115%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 0.52,
                        delay: 0.08 + i * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block text-paper"
                    >
                      {ch}
                    </motion.span>
                  </span>
                ))}
                <span className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em]">
                  <motion.span
                    initial={{ y: "115%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.56,
                      delay: 0.36,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block font-serif italic font-light lowercase text-acc"
                  >
                    {lastWord}
                  </motion.span>
                </span>
              </div>

              {/* Dynamic Status Pill */}
              <motion.p
                key={statusIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22 }}
                className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-paper/60 sm:text-[11px]"
              >
                {STATUS_STEPS[statusIdx]}
              </motion.p>
            </div>

            {/* Bottom Row: Giant Numeric Counter + Full-Width Progress Line */}
            <div className="relative z-10 space-y-3">
              <div className="flex items-end justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/50">
                  {PROFILE.location}
                </span>
                <span className="font-display text-5xl font-bold leading-none tabular-nums tracking-[-0.04em] text-acc sm:text-7xl">
                  {String(pct).padStart(3, "0")}
                  <span className="ml-1 font-mono text-sm font-medium text-paper/45">
                    %
                  </span>
                </span>
              </div>

              <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/12">
                <div
                  style={{
                    transform: `scaleX(${pct / 100})`,
                    transformOrigin: "left center",
                  }}
                  className="h-full w-full rounded-full bg-acc shadow-[0_0_16px_var(--acc)]"
                />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
