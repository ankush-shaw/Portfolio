"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

const CARD_VISUALS = [
  {
    bg: "#11182F",
    accentFrame: "var(--acc)",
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
    accentFrame: "var(--acc-soft)",
    image: "/images/project-ledger.jpg",
  },
];

const CARD_W = 320;
const CARD_GAP = 40;
const STRIDE = CARD_W + CARD_GAP; // 360px per card

/**
 * Mobile Swipeable Horizontal Carousel (< 768px):
 * - Native sideways swipe with CSS scroll-snap (`snap-x snap-mandatory`)
 * - No 280vh vertical pin; peeks the next card so sideways swipe is obvious
 * - Crisp unclipped outlined 01–05 numerals, hue-morphing background, synced progress & arrows
 */
function MobileJourneyCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const total = ACHIEVEMENTS.length;
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let closest = 0;
    let minDist = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const d = Math.abs(center - cardCenter);
      if (d < minDist) {
        minDist = d;
        closest = i;
      }
    });
    if (closest !== activeIdx) setActiveIdx(closest);
  };

  const scrollToCard = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, targetIdx));
    cardRefs.current[clamped]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const currentTheme = CARD_VISUALS[activeIdx % CARD_VISUALS.length];
  const progressRatio = total > 1 ? (activeIdx + 1) / total : 1;

  return (
    <section
      id="achievements"
      style={{ backgroundColor: currentTheme.bg }}
      className="relative overflow-x-clip py-20 text-paper transition-colors duration-500 ease-out"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Header + Controls */}
      <div className="relative z-10 flex items-end justify-between gap-4 px-5">
        <div>
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-acc-soft">
            <Award className="h-3.5 w-3.5" />
            <span>Journey &amp; Recognition</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.04em]">
            Milestones &amp;{" "}
            <span className="font-serif italic font-light lowercase text-acc">
              awards.
            </span>
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToCard(activeIdx - 1)}
            aria-label="Previous milestone"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-paper transition active:bg-acc"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToCard(activeIdx + 1)}
            aria-label="Next milestone"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-paper transition active:bg-acc"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Swipe hint */}
      <p className="relative z-10 mt-3 px-5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
        Swipe left / right →
      </p>

      {/* Native Sideways Swipe Track (scroll-snap, zero vertical pin!) */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="relative z-10 mt-2 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-20 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {ACHIEVEMENTS.map((item, i) => {
          const isActive = i === activeIdx;
          const visual = CARD_VISUALS[i % CARD_VISUALS.length];
          const num = String(i + 1).padStart(2, "0");

          return (
            <article
              key={item.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onClick={() => scrollToCard(i)}
              className="relative w-[80vw] max-w-[320px] shrink-0 snap-center select-none"
            >
              {/* Crisp unclipped outlined numeral above card */}
              <span
                aria-hidden="true"
                style={{
                  WebkitTextStroke: isActive
                    ? `1.6px ${visual.accentFrame}`
                    : "1.1px rgba(244, 241, 235, 0.28)",
                  color: isActive ? "rgba(255, 255, 255, 0.03)" : "transparent",
                }}
                className="pointer-events-none absolute -top-[4.1rem] left-2 z-0 font-display text-[4.9rem] font-bold leading-none tracking-[-0.04em] transition-all duration-300"
              >
                {num}
              </span>

              {/* Colored framed rounded card */}
              <div
                style={{
                  backgroundColor: isActive
                    ? visual.accentFrame
                    : "rgba(255,255,255,0.09)",
                }}
                className="relative z-10 overflow-hidden rounded-[22px] p-2 shadow-[0_24px_50px_-22px_rgba(0,0,0,0.6)] transition-colors duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-ink">
                  <Image
                    src={visual.image}
                    alt={item.title}
                    fill
                    sizes="80vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-acc-cream">
                    {item.badge}
                  </span>
                  <span className="absolute bottom-2.5 left-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                    {item.year}
                  </span>
                </div>
              </div>

              {/* Meta below card */}
              <div className="mt-4 px-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-acc-soft">
                  {item.org}
                </p>
                <h3 className="mt-1 font-display text-lg font-bold uppercase leading-tight tracking-tight text-paper">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CFC8BE]">
                  {item.detail}
                </p>
                {isActive && item.href && (
                  <Link
                    href={item.href}
                    className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-acc transition hover:text-paper"
                  >
                    Open project <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
              {item.href && isActive && (
                <Link
                  href={item.href}
                  aria-label={`Open ${item.org} case study`}
                  className="absolute inset-0 z-20 rounded-[24px]"
                />
              )}
            </article>
          );
        })}
      </div>

      {/* Synced progress bar & dots */}
      <div className="relative z-10 mt-6 flex items-center gap-4 px-5">
        <span className="font-mono text-xs font-semibold tabular-nums text-paper">
          {String(activeIdx + 1).padStart(2, "0")}
        </span>
        <div className="relative h-[2px] flex-1 overflow-hidden bg-white/15">
          <div
            style={{ transform: `scaleX(${progressRatio})`, transformOrigin: "left" }}
            className="h-full w-full bg-acc transition-transform duration-300 ease-out"
          />
        </div>
        <span className="font-mono text-xs tabular-nums text-white/55">
          {String(total).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
}

/**
 * Desktop Scroll-Linked Horizontal Deck (>= 768px):
 * - Sticky pinned viewport glides continuously left <-> right as you scroll down/up
 * - Active centered card elevates, lights up its outlined numeral, morphs background hue
 */
function DesktopJourneyDeck() {
  const wrapperRef = useRef<HTMLElement>(null);
  const total = ACHIEVEMENTS.length;
  const [activeIdx, setActiveIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const startX = -(CARD_W / 2);
  const endX = -((total - 1) * STRIDE + CARD_W / 2);
  const trackX = useTransform(scrollYProgress, [0, 1], [startX, endX]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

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
      className="relative h-[280vh] text-paper transition-colors duration-700 ease-out"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden py-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-acc-soft">
              <Award className="h-4 w-4" />
              <span>Journey &amp; Recognition</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.04em] sm:text-5xl">
              Milestones &amp;{" "}
              <span className="font-serif italic font-light lowercase text-acc">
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
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-paper transition hover:border-acc hover:bg-acc hover:text-acc-fg cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIdx + 1)}
              aria-label="Next milestone"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-paper transition hover:border-acc hover:bg-acc hover:text-acc-fg cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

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
                  data-cursor={isActive && item.href ? "open" : undefined}
                  onClick={isActive && item.href ? undefined : () => scrollToIndex(i)}
                  animate={{
                    y: isActive ? -8 : 20,
                    scale: isActive ? 1.03 : 0.9,
                    opacity: isActive ? 1 : 0.42,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  style={{ width: `${CARD_W}px` }}
                  className="group relative shrink-0 cursor-pointer select-none"
                >
                  {isActive && item.href && (
                    <Link
                      href={item.href}
                      aria-label={`Open ${item.org} case study`}
                      className="absolute inset-0 z-20 rounded-[24px]"
                    />
                  )}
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

                  <div
                    style={{
                      backgroundColor: isActive
                        ? visual.accentFrame
                        : "rgba(255,255,255,0.08)",
                    }}
                    className="relative z-10 overflow-hidden rounded-[24px] p-2.5 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)] transition-colors duration-500"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-ink">
                      <Image
                        src={visual.image}
                        alt={item.title}
                        fill
                        sizes="320px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
                      <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-acc-cream backdrop-blur-sm">
                        {item.badge}
                      </span>
                      <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                        {item.year}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 px-1">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-acc-soft">
                      {item.org}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold uppercase leading-tight tracking-tight text-paper sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#CFC8BE]">
                      {item.detail}
                    </p>
                    {isActive && item.href && (
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-acc transition group-hover:translate-x-0.5">
                        Open project <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center gap-4 px-5 sm:px-8 lg:px-12">
          <span className="font-mono text-xs font-semibold tabular-nums text-paper">
            {String(activeIdx + 1).padStart(2, "0")}
          </span>
          <div className="relative h-[2px] flex-1 overflow-hidden bg-white/15">
            <motion.div
              style={{ scaleX: progressScale, transformOrigin: "left" }}
              className="h-full w-full bg-acc"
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

export function JourneySection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isMobile ? <MobileJourneyCarousel /> : <DesktopJourneyDeck />;
}
