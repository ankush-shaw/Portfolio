"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ArrowUpRight, Layers, List } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/portfolio";
import { SplitPillButton } from "./SplitPillButton";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web & UI",
  "Web3",
  "IoT & Concept",
];

/**
 * Alphanumeric year scramble on scroll-in (jab.dev frame-by-frame finding!)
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
 * Selected Work — Dual Mode:
 * 1) Stacked Scaling Deck (ashishtewari.in): alternating light/dark rounded cards
 *    with sticky stacking, plus custom magnetic #ff4d1f "View" circle cursor!
 * 2) Ruled Index Mode (jab.dev): alphanumeric year scramble, arrow ↗ -> →,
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
      className="draft-rails border-t border-[#111013]/12 bg-[#F4F1EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#666057]">
              Selected Work{" "}
              <sup className="ml-1 font-semibold text-[#FF4D1F]">
                ({PROJECTS.length})
              </sup>
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] text-[#111013] sm:text-6xl">
              Real builds &amp;{" "}
              <span className="font-serif italic font-light text-[#FF4D1F]">
                prototypes.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Pills w/ Circular Superscript Counts (jab.dev) */}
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
                        ? "text-[#FFFAF5]"
                        : "border border-[#111013]/15 bg-white text-[#111013] hover:border-[#FF4D1F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="workFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#111013]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                    <span
                      className={`relative z-10 flex h-5 min-w-5 items-center justify-center rounded-full px-1 font-mono text-[10px] font-semibold ${
                        active
                          ? "bg-[#FF4D1F] text-[#FFFAF5]"
                          : "bg-[#F4F1EB] text-[#111013]"
                      }`}
                    >
                      {countFor(cat)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mode Switch */}
            <div className="inline-flex rounded-full border border-[#111013]/15 bg-white p-1">
              <button
                type="button"
                onClick={() => setMode("deck")}
                aria-label="Stacked deck view"
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition cursor-pointer ${
                  mode === "deck"
                    ? "bg-[#111013] text-[#F4F1EB]"
                    : "text-[#666057] hover:text-[#111013]"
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
                    ? "bg-[#111013] text-[#F4F1EB]"
                    : "text-[#666057] hover:text-[#111013]"
                }`}
              >
                <List className="h-3 w-3" /> Index
              </button>
            </div>
          </div>
        </div>

        {/* Mode 1: Stacked Scaling Deck (ashishtewari.in) */}
        <AnimatePresence mode="wait">
          {mode === "deck" ? (
            <motion.div
              key={`deck-${category}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="mt-14 space-y-8"
            >
              {filtered.map((project, idx) => {
                const dark = Boolean(project.darkCard);
                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`sticky rounded-[24px] border p-5 transition-transform duration-500 sm:p-8 lg:p-10 ${
                      dark
                        ? "border-white/10 bg-[#111013] text-[#F4F1EB] shadow-[0_24px_64px_-28px_rgba(17,16,19,0.55)]"
                        : "border-[#111013]/10 bg-white text-[#111013] shadow-[0_20px_54px_-28px_rgba(17,16,19,0.18)]"
                    }`}
                    style={{
                      top: `${88 + Math.min(idx, 4) * 16}px`,
                      zIndex: idx + 1,
                    }}
                  >
                    <div className="grid items-center gap-8 lg:grid-cols-12">
                      {/* Left Copy */}
                      <div className="flex flex-col justify-between lg:col-span-5">
                        <div>
                          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                            <span className={dark ? "text-[#9E978E]" : "text-[#666057]"}>
                              {project.index} / {String(PROJECTS.length).padStart(2, "0")}
                            </span>
                            <span className="rounded-full bg-[#FF4D1F]/12 px-2.5 py-1 text-[10px] font-semibold text-[#FF4D1F]">
                              {project.status}
                            </span>
                          </div>

                          <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
                            {project.title}
                          </h3>
                          <p
                            className={`mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] ${
                              dark ? "text-[#9E978E]" : "text-[#666057]"
                            }`}
                          >
                            {project.subtitle}
                          </p>

                          <p
                            className={`mt-4 text-sm leading-relaxed ${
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
                                    ? "bg-white/10 text-[#F4F1EB]"
                                    : "bg-[#F4F1EB] text-[#111013]"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div
                          className={`mt-7 flex flex-wrap items-end justify-between gap-4 border-t pt-5 ${
                            dark ? "border-white/12" : "border-[#111013]/10"
                          }`}
                        >
                          <div>
                            <p className="font-display text-3xl font-bold leading-none text-[#FF4D1F]">
                              {project.highlightMetric.value}
                            </p>
                            <p
                              className={`mt-1 text-[11px] ${
                                dark ? "text-[#9E978E]" : "text-[#666057]"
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

                      {/* Right Image (triggers magnetic #ff4d1f "View" cursor!) */}
                      <Link
                        href={`/work/${project.slug}`}
                        data-cursor="view-case"
                        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#E6E0D4] lg:col-span-7"
                      >
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            /* Mode 2: Ruled Index w/ Year Scramble + Arrow ↗→→ + Floating Thumbnail (jab.dev) */
            <motion.div
              key={`index-${category}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative mt-12 divide-y divide-[#111013]/14 border-y border-[#111013]/14"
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
                      <span className="font-mono text-xs text-[#FF4D1F]">
                        {project.index}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#111013] transition-transform duration-300 group-hover:translate-x-2 group-hover:text-[#FF4D1F] sm:text-4xl">
                          {project.title}
                          {project.liveUrl && (
                            <span
                              title="Live demo"
                              className="ml-2 inline-block h-2 w-2 rounded-full bg-[#FF4D1F] align-middle"
                            />
                          )}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#666057]">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Floating tilted thumbnail preview card (jab.dev video 00:49.0) */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
                          animate={{ opacity: 1, scale: 1, rotate: -2 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.2 }}
                          className="pointer-events-none hidden overflow-hidden rounded-2xl border border-white/20 bg-[#111013] p-1.5 shadow-2xl lg:block"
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
                          <span className="mt-1.5 inline-block rounded-full bg-[#FF4D1F] px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#FFFAF5]">
                            {project.status}
                          </span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center gap-6 text-[#666057]">
                      <ScrambleYear target={project.year} />
                      <ArrowUpRight className="h-5 w-5 text-[#FF4D1F] transition-transform duration-300 group-hover:rotate-45" />
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom archive link */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#111013]/12 pt-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#666057]">
            ● Orange dot indicates a live demo URL
          </p>
          <Link
            href="/work"
            className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#111013] underline underline-offset-4 transition hover:text-[#FF4D1F]"
          >
            See full archive →
          </Link>
        </div>
      </div>
    </section>
  );
}
