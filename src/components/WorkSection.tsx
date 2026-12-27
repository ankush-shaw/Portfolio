"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Layers, List } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { SplitPillButton } from "./SplitPillButton";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web & UI",
  "Web3",
  "IoT & Concept",
];

/**
 * Alphanumeric year scramble on scroll-in (jab.dev frame-by-frame finding)
 */
function ScrambleYear({ target }: { target: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [text, setText] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const chars = "0123456789ABCDEF";
    let step = 0;
    const total = 10;
    const id = setInterval(() => {
      step += 1;
      if (step >= total) {
        setText(target);
        clearInterval(id);
        return;
      }
      setText(
        target
          .split("")
          .map((ch, idx) =>
            idx < Math.floor((step / total) * target.length)
              ? ch
              : chars[Math.floor(Math.random() * chars.length)]
          )
          .join("")
      );
    }, 45);
    return () => clearInterval(id);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-mono text-xs tabular-nums">
      {text}
    </span>
  );
}

/**
 * Single silky-smooth depth-stacking card (ashishtewari.in physics):
 * - Driven strictly by spring-smoothed deck scroll progress (zero whileInView flicker!)
 * - Scales down & subtly dims as subsequent cards glide over it
 * - Consistent height + full-bleed right visual panel w/ gentle scroll parallax
 */
function StackedProjectCard({
  project,
  idx,
  total,
  deckProgress,
}: {
  project: ProjectItem;
  idx: number;
  total: number;
  deckProgress: MotionValue<number>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const dark = Boolean(project.darkCard);

  // Scale & dim ONLY once the next card starts rising over this card —
  // so whichever card is currently in front stays 100% full brightness
  // when scrolling both down AND back up!
  const isLast = idx >= total - 1;
  const coverStart = total > 1 ? (idx + 0.52) / total : 1;
  const coverEnd = total > 1 ? Math.min(1, (idx + 1.05) / total) : 1;
  const targetScale = 1 - Math.max(0, (total - 1 - idx) * 0.032);
  const scale = useTransform(
    deckProgress,
    [coverStart, 1],
    [1, isLast ? 1 : targetScale]
  );
  const dimOpacity = useTransform(
    deckProgress,
    [coverStart, coverEnd],
    [0, isLast ? 0 : dark ? 0.28 : 0.14]
  );

  // Gentle scroll-scrubbed parallax inside each card's image frame
  const { scrollYProgress: cardScroll } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(cardScroll, [0, 1], ["-5%", "5%"]);

  return (
    <div
      ref={wrapRef}
      className="sticky"
      style={{
        top: `${84 + Math.min(idx, 5) * 14}px`,
        zIndex: idx + 1,
      }}
    >
      <motion.article
        style={{ scale, transformOrigin: "center top" }}
        className={`relative overflow-hidden rounded-[26px] border will-change-transform ${
          dark
            ? "border-white/10 bg-ink text-paper shadow-[0_28px_70px_-28px_rgba(17,16,19,0.58)]"
            : "border-ink/10 bg-white text-ink shadow-[0_24px_60px_-28px_rgba(17,16,19,0.16)]"
        }`}
      >
        {/* Subtle depth veil as next card rises over this card */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: dimOpacity }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[26px] bg-ink"
        />

        <div className="grid lg:h-[520px] lg:grid-cols-12">
          {/* Left Copy Column — generous editorial breathing room */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-11">
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                <span className={dark ? "text-[#9E978E]" : "text-mute"}>
                  {project.index} / {String(PROJECTS.length).padStart(2, "0")}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                    dark
                      ? "bg-acc/16 text-acc"
                      : "bg-acc/28 text-acc-text"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="mt-6 font-display text-3xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-5xl">
                {project.title}
              </h3>
              <p
                className={`mt-2 font-mono text-[11px] uppercase tracking-[0.1em] ${
                  dark ? "text-[#9E978E]" : "text-mute"
                }`}
              >
                {project.subtitle}
              </p>

              <p
                className={`mt-5 text-sm leading-relaxed ${
                  dark ? "text-[#C9C2B8]" : "text-[#4D4740]"
                }`}
              >
                {project.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1 font-mono text-[10px] ${
                      dark
                        ? "bg-white/10 text-paper"
                        : "bg-paper text-ink"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div
              className={`mt-8 flex flex-wrap items-end justify-between gap-4 border-t pt-5 ${
                dark ? "border-white/12" : "border-ink/10"
              }`}
            >
              <div>
                <p
                  className={`font-display text-3xl font-bold leading-none ${
                    dark ? "text-acc" : "text-acc-text"
                  }`}
                >
                  {project.highlightMetric.value}
                </p>
                <p
                  className={`mt-1 text-[11px] ${
                    dark ? "text-[#9E978E]" : "text-mute"
                  }`}
                >
                  {project.highlightMetric.label}
                </p>
              </div>

              <SplitPillButton
                href={`/work/${project.slug}`}
                label="Case study"
                variant={dark ? "light" : "dark"}
                size="sm"
              />
            </div>
          </div>

          {/* Right Media Panel — full-bleed inside card w/ silky scroll parallax */}
          <Link
            href={`/work/${project.slug}`}
            data-cursor="view-case"
            className="group relative block aspect-[16/10] w-full overflow-hidden bg-[#E6E0D4] lg:col-span-7 lg:aspect-auto lg:h-full"
          >
            <motion.div
              style={{ y: imageY }}
              className="absolute inset-0 scale-[1.12] will-change-transform"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </motion.div>
          </Link>
        </div>
      </motion.article>
    </div>
  );
}

/** Stacked Deck wrapper holding the spring-damped deck progress */
function StackedDeck({ projects }: { projects: ProjectItem[] }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: deckRef,
    offset: ["start start", "end end"],
  });

  // Spring smoothing keeps card depth scaling velvety on mouse wheel & touch
  const smoothDeck = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.45,
    restDelta: 0.0005,
  });

  return (
    <div
      ref={deckRef}
      className="mt-14 flex flex-col gap-10 pb-6 sm:gap-14 lg:gap-[16vh]"
    >
      {projects.map((project, idx) => (
        <StackedProjectCard
          key={project.slug}
          project={project}
          idx={idx}
          total={projects.length}
          deckProgress={smoothDeck}
        />
      ))}
    </div>
  );
}

/**
 * Selected Work — Dual Mode:
 * 1) Stacked Scaling Deck (ashishtewari.in): spring-smoothed depth scale, recession veil,
 *    consistent full-bleed cards, image scroll parallax & "View" circle cursor!
 * 2) Ruled Index Mode (jab.dev): alphanumeric year scramble, arrow ↗→→,
 *    and floating tilted thumbnail preview card following the hovered row!
 */
export function WorkSection() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [mode, setMode] = useState<"deck" | "index">("deck");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const filtered =
    category === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(category));

  const countFor = (cat: ProjectCategory) =>
    cat === "All"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(cat)).length;

  return (
    <section
      id="work"
      className="draft-rails border-t border-ink/12 bg-paper py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
              Selected Work{" "}
              <sup className="ml-1 font-semibold text-acc-text">
                ({PROJECTS.length})
              </sup>
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] text-ink sm:text-6xl">
              Real builds &amp;{" "}
              <span className="font-serif italic font-light text-acc-text">
                prototypes.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Pills w/ Circular Superscript Counts */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "text-acc-cream"
                        : "border border-ink/15 bg-white text-ink hover:border-acc"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="workFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-ink"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                    <span
                      className={`relative z-10 flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[10px] font-semibold ${
                        active
                          ? "bg-acc text-acc-fg"
                          : "bg-paper text-ink"
                      }`}
                    >
                      {countFor(cat)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mode Switch */}
            <div className="inline-flex rounded-full border border-ink/15 bg-white p-1">
              <button
                type="button"
                onClick={() => setMode("deck")}
                aria-label="Stacked deck view"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition cursor-pointer ${
                  mode === "deck"
                    ? "bg-ink text-paper"
                    : "text-mute hover:text-ink"
                }`}
              >
                <Layers className="h-3 w-3" /> Deck
              </button>
              <button
                type="button"
                onClick={() => setMode("index")}
                aria-label="Ruled index view"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition cursor-pointer ${
                  mode === "index"
                    ? "bg-ink text-paper"
                    : "text-mute hover:text-ink"
                }`}
              >
                <List className="h-3 w-3" /> Index
              </button>
            </div>
          </div>
        </div>

        {/* Mode 1: Silky Depth-Scaling Stacked Deck */}
        <AnimatePresence mode="wait">
          {mode === "deck" ? (
            <motion.div
              key={`deck-${category}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <StackedDeck projects={filtered} />
            </motion.div>
          ) : (
            /* Mode 2: Ruled Index w/ Year Scramble + Floating Thumbnail */
            <motion.div
              key={`index-${category}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative mt-12 divide-y divide-ink/14 border-y border-ink/14"
            >
              {filtered.map((project, idx) => {
                const isHovered = hoveredIdx === idx;
                return (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    className="group relative flex flex-wrap items-center justify-between gap-4 py-7 transition-colors"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-acc">
                        {project.index}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-2 group-hover:text-acc sm:text-4xl">
                          {project.title}
                          {project.liveUrl && (
                            <span
                              title="Live demo"
                              className="ml-2 inline-block h-2 w-2 rounded-full bg-acc align-middle"
                            />
                          )}
                        </h3>
                        <p className="mt-0.5 text-xs text-mute">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
                          animate={{ opacity: 1, scale: 1, rotate: -2 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.2 }}
                          className="pointer-events-none hidden overflow-hidden rounded-2xl border border-white/20 bg-ink p-1.5 shadow-2xl lg:block"
                        >
                          <div className="relative h-24 w-40 overflow-hidden rounded-xl">
                            <Image
                              src={project.image}
                              alt=""
                              fill
                              sizes="160px"
                              className="object-cover"
                            />
                          </div>
                          <span className="mt-1.5 inline-block rounded-full bg-acc px-2.5 py-0.5 font-mono text-[9px] font-semibold text-acc-fg">
                            {project.status}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-6 text-mute">
                      <ScrambleYear target={project.year} />
                      <ArrowUpRight className="h-5 w-5 text-acc transition-transform duration-300 group-hover:rotate-45" />
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom archive link */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            ● Orange dot indicates a live demo URL
          </p>
          <Link
            href="/work"
            className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink underline underline-offset-4 transition hover:text-acc"
          >
            See full archive →
          </Link>
        </div>
      </div>
    </section>
  );
}
