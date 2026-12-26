"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

const CARD_VISUALS = [
  {
    bg: "#11182F", // section morph hue
    accentFrame: "#FF4D1F",
    image: "/images/project-pulseboard.jpg",
  },
  {
    bg: "#262016",
    accentFrame: "#F5C451",
    image: "/images/project-atelier.jpg",
  },
  {
    bg: "#161B2E",
    accentFrame: "#7B93FF",
    image: "/images/project-relay.jpg",
  },
  {
    bg: "#10211F",
    accentFrame: "#34D399",
    image: "/images/project-opspulse.jpg",
  },
  {
    bg: "#1D1418",
    accentFrame: "#FF6A3D",
    image: "/images/project-ledger.jpg",
  },
];

/**
 * Journey & Recognition — Gui Ferreira-style Color-Morphing Horizontal Deck
 * (exact match to uploaded video 00:00.0 -> 00:08.0):
 * - Giant outlined index numerals (01–05) behind each card; active lights up #FF4D1F
 * - Active center card lifts cleanly while neighbors dip & dim
 * - Entire section background smoothly morphs hue to match the active card
 * - Click any card or use ← / → controls (no frustrating scroll trap)
 * - Crisp bottom hairline progress bar tracking 01 -> 05
 */
export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = ACHIEVEMENTS.length;
  const currentTheme = CARD_VISUALS[activeIdx % CARD_VISUALS.length];

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const progressPct = ((activeIdx + 1) / total) * 100;

  return (
    <section
      id="achievements"
      style={{ backgroundColor: currentTheme.bg }}
      className="relative overflow-hidden py-24 text-[#F4F1EB] transition-colors duration-700 ease-out sm:py-32"
    >
      {/* Subtle architectural crosshair background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Controls */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6A3D]">
              <Award className="h-4 w-4" />
              <span>Journey &amp; Recognition</span>
            </div>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] sm:text-6xl">
              Milestones &amp;{" "}
              <span className="font-serif italic font-light lowercase text-[#FF4D1F]">
                awards.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous milestone"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#F4F1EB] transition hover:border-[#FF4D1F] hover:bg-[#FF4D1F] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next milestone"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#F4F1EB] transition hover:border-[#FF4D1F] hover:bg-[#FF4D1F] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Centered Staggered Card Deck */}
        <div className="relative -mx-5 mt-14 overflow-hidden sm:-mx-8 lg:-mx-12">
          <div className="pb-8 pt-16">
            <motion.div
              className="relative left-1/2 flex w-max items-start gap-9"
              animate={{
                x: -(activeIdx * 356 + 160),
              }}
              transition={{ type: "spring", stiffness: 200, damping: 28 }}
            >
              {ACHIEVEMENTS.map((item, i) => {
                const isActive = i === activeIdx;
                const visual = CARD_VISUALS[i % CARD_VISUALS.length];
                const num = String(i + 1).padStart(2, "0");

                return (
                  <motion.article
                    key={item.id}
                    onClick={() => setActiveIdx(i)}
                    animate={{
                      y: isActive ? -28 : 16,
                      scale: isActive ? 1.03 : 0.91,
                      opacity: isActive ? 1 : 0.42,
                    }}
                    transition={{ type: "spring", stiffness: 240, damping: 26 }}
                    className="group relative w-[320px] shrink-0 cursor-pointer select-none sm:w-[320px]"
                  >
                    {/* Giant Outlined Background Numeral (exact Gui Ferreira style!) */}
                    <span
                      aria-hidden="true"
                      style={{
                        WebkitTextStroke: isActive
                          ? "1.5px #FF4D1F"
                          : "1px rgba(244, 241, 235, 0.2)",
                        color: "transparent",
                      }}
                      className="pointer-events-none absolute -top-16 left-1 z-0 font-display text-[7.5rem] font-bold leading-none tracking-[-0.05em] transition-all duration-500"
                    >
                      {num}
                    </span>

                    {/* Colored Framed Rounded Showcase Card */}
                    <div
                      style={{
                        backgroundColor: isActive
                          ? visual.accentFrame
                          : "rgba(255,255,255,0.08)",
                      }}
                      className="relative z-10 overflow-hidden rounded-[24px] p-2.5 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)] transition-colors duration-500"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#111013]">
                        <Image
                          src={visual.image}
                          alt={item.title}
                          fill
                          sizes="320px"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111013]/85 via-[#111013]/20 to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full bg-[#111013]/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FFFAF5] backdrop-blur-sm">
                          {item.badge}
                        </span>
                        <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                          {item.year}
                        </span>
                      </div>
                    </div>

                    {/* Text Meta Below Card */}
                    <div className="mt-5 px-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF6A3D]">
                        {item.org}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold uppercase leading-tight tracking-tight text-[#F4F1EB]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#CFC8BE]">
                        {item.detail}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Bottom Hairline Progress Bar (exact Gui Ferreira style: 01 ━━━ 05) */}
        <div className="mt-6 flex items-center gap-4">
          <span className="font-mono text-xs font-semibold tabular-nums text-[#F4F1EB]">
            {String(activeIdx + 1).padStart(2, "0")}
          </span>
          <div className="relative h-[2px] flex-1 overflow-hidden bg-white/15">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ type: "spring", stiffness: 200, damping: 28 }}
              className="h-full bg-[#FF4D1F]"
            />
          </div>
          <span className="font-mono text-xs tabular-nums text-white/55">
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
