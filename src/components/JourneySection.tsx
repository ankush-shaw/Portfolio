"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

const CARD_VISUALS = [
  {
    bg: "#11182F",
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

const CARD_W = 320;
const CARD_GAP = 40;
const STRIDE = CARD_W + CARD_GAP; // 360px per card

/**
 * Journey & Recognition — Scroll-Linked Horizontal Deck (exact Gui Ferreira video!):
 * - Sticky pinned viewport glides continuously left <-> right as you scroll down/up
 * - Active centered card elevates, lights up its giant outlined numeral #FF4D1F,
 *   and morphs the section background hue
 * - Bottom hairline progress bar fills smoothly in real time with scroll
 * - Clicking any card or ← / → smoothly scrolls straight to that milestone
 */
export function JourneySection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const total = ACHIEVEMENTS.length;
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Continuous horizontal glide from card 0 centered -> last card centered
  const startX = -(CARD_W / 2); // -160px
  const endX = -((total - 1) * STRIDE + CARD_W / 2); // -(4*360 + 160) = -1600px
  const trackX = useTransform(scrollYProgress, [0, 1], [startX, endX]);

  // Continuous bottom hairline progress bar fill
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  // Update active card index smoothly from scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(total - 1, Math.max(0, Math.round(latest * (total - 1))));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  const scrollToIndex = (targetIdx: number) => {
    const el = wrapperRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    const scrollable = el.offsetHeight - window.innerHeight;
    const ratio = total > 1 ? clamped / (total - 1) : 0;
    window.scrollTo({
      top: el.offsetTop + scrollable * ratio,
      behavior: "smooth",
    });
  };

  const currentTheme = CARD_VISUALS[activeIdx % CARD_VISUALS.length];

  return (
    <section
      id="achievements"
      ref={wrapperRef}
      style={{ backgroundColor: currentTheme.bg }}
      className="relative h-[280vh] text-[#F4F1EB] transition-colors duration-700 ease-out"
    >
      {/* Sticky full-viewport horizontal stage */}
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden py-10 sm:py-12">
        {/* Subtle architectural grid background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Header + Controls */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF6A3D]">
              <Award className="h-4 w-4" />
              <span>Journey &amp; Recognition</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.04em] sm:text-5xl">
              Milestones &amp;{" "}
              <span className="font-serif italic font-light lowercase text-[#FF4D1F]">
                awards.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="mr-2 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-white/50 sm:inline">
              Scroll to glide
            </span>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIdx - 1)}
              aria-label="Previous milestone"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F4F1EB] transition hover:border-[#FF4D1F] hover:bg-[#FF4D1F] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIdx + 1)}
              aria-label="Next milestone"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F4F1EB] transition hover:border-[#FF4D1F] hover:bg-[#FF4D1F] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Continuous Scroll-Linked Horizontal Card Track */}
        <div className="relative z-10 w-full overflow-x-clip overflow-y-visible pb-8 pt-24 sm:pt-28">
          <motion.div
            style={{ x: trackX, gap: `${CARD_GAP}px` }}
            className="relative left-1/2 flex w-max items-start will-change-transform"
          >
            {ACHIEVEMENTS.map((item, i) => {
              const isActive = i === activeIdx;
              const visual = CARD_VISUALS[i % CARD_VISUALS.length];
              const num = String(i + 1).padStart(2, "0");

              return (
                <motion.article
                  key={item.id}
                  onClick={() => scrollToIndex(i)}
                  animate={{
                    y: isActive ? -8 : 20,
                    scale: isActive ? 1.03 : 0.9,
                    opacity: isActive ? 1 : 0.42,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  style={{ width: `${CARD_W}px` }}
                  className="group relative shrink-0 cursor-pointer select-none"
                >
                  {/* Giant Outlined Index Numeral — sits cleanly above the card! */}
                  <span
                    aria-hidden="true"
                    style={{
                      WebkitTextStroke: isActive
                        ? `1.8px ${visual.accentFrame}`
                        : "1.2px rgba(244, 241, 235, 0.28)",
                      color: isActive ? "rgba(255, 255, 255, 0.03)" : "transparent",
                    }}
                    className="pointer-events-none absolute -top-[4.4rem] left-2 z-0 font-display text-[5.4rem] font-bold leading-none tracking-[-0.04em] transition-all duration-500 sm:-top-[5.1rem] sm:text-[6.2rem]"
                  >
                    {num}
                  </span>

                  {/* Colored Framed Rounded Card */}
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
                  <div className="mt-4 px-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF6A3D]">
                      {item.org}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold uppercase leading-tight tracking-tight text-[#F4F1EB] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#CFC8BE]">
                      {item.detail}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Continuous Scroll-Linked Bottom Progress Bar */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center gap-4 px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-xs font-semibold tabular-nums text-[#F4F1EB]">
            {String(activeIdx + 1).padStart(2, "0")}
          </span>
          <div className="relative h-[2px] flex-1 overflow-hidden bg-white/15">
            <motion.div
              style={{ scaleX: progressScale, transformOrigin: "left" }}
              className="h-full w-full bg-[#FF4D1F]"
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
