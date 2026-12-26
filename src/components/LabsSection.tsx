"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LABS } from "@/data/portfolio";

const PANEL_THEMES = [
  { bg: "#111013", fg: "#F4F1EB", muted: "#A8A095", chip: "rgba(255,255,255,0.12)" },
  { bg: "#DDD7CC", fg: "#111013", muted: "#524D45", chip: "rgba(17,16,19,0.1)" },
  { bg: "#FF4D1F", fg: "#FFFAF5", muted: "rgba(255,250,245,0.88)", chip: "rgba(17,16,19,0.16)" },
];

const PANEL_PHOTOS = [
  ["/images/project-atelier.jpg", "/images/project-syncpad.jpg", "/images/hero-studio.jpg"],
  ["/images/project-relay.jpg", "/images/project-pulseboard.jpg", "/images/project-opspulse.jpg"],
  ["/images/project-ledger.jpg", "/images/project-pulseboard.jpg", "/images/project-relay.jpg"],
];

/**
 * 3-Panel Expanding Horizontal Accordion (exact guiferreira.com video 00:10.5 -> 00:12.0):
 * - Panel 01 (Obsidian) | Panel 02 (Warm Stone) | Panel 03 (Vermilion #ff4d1f)
 * - Active panel expands smoothly and fans out 3 tilted preview cards horizontally
 * - Collapsed panels compress their 3 photos into a tilted stacked deck
 */
export function LabsSection() {
  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <section
      id="labs"
      className="border-t border-[#111013]/10 bg-[#F4F1EB] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#666057]">
              Labs &amp; Concepts
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] text-[#111013] sm:text-6xl">
              Three active{" "}
              <span className="font-serif italic font-light lowercase text-[#FF4D1F]">
                explorations.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#524D45]">
            Click any panel to expand its preview deck — early concepts,
            hackathon leads, and Web3 experiments.
          </p>
        </div>

        {/* 3-Panel Expanding Horizontal Deck */}
        <div className="mt-12 flex flex-col gap-4 lg:h-[500px] lg:flex-row">
          {LABS.map((lab, idx) => {
            const isActive = idx === activeIdx;
            const theme = PANEL_THEMES[idx % PANEL_THEMES.length];
            const photos = PANEL_PHOTOS[idx % PANEL_PHOTOS.length];

            return (
              <motion.div
                key={lab.index}
                layout
                onClick={() => setActiveIdx(idx)}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backgroundColor: theme.bg,
                  color: theme.fg,
                  flex: isActive ? "2.6 1 0%" : "1 1 0%",
                }}
                className="group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[22px] p-6 cursor-pointer sm:p-8 lg:min-h-0"
              >
                {/* Top Metadata + Title */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span style={{ color: theme.muted }}>{lab.badge}</span>
                    <span style={{ color: theme.muted }}>{lab.index}</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold uppercase leading-[0.95] tracking-[-0.03em] sm:text-4xl">
                    {lab.title}
                  </h3>

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      height: isActive ? "auto" : 0,
                    }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <p
                      className="mt-4 max-w-md text-sm leading-relaxed"
                      style={{ color: theme.muted }}
                    >
                      {lab.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {lab.stack.map((tech) => (
                        <span
                          key={tech}
                          style={{ backgroundColor: theme.chip }}
                          className="rounded-full px-3 py-1 font-mono text-[10px] font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                      {lab.githubUrl && (
                        <a
                          href={lab.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-full bg-[#111013] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FFFAF5] transition hover:opacity-85"
                        >
                          GitHub <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Fanned vs Stacked Photo Deck (exact Gui Talks signature!) */}
                <div className="relative mt-8 flex h-44 items-end justify-center sm:h-52">
                  {photos.map((src, pi) => {
                    const fannedOffset =
                      pi === 0 ? "-112px" : pi === 1 ? "0px" : "112px";
                    const fannedRot = pi === 0 ? -5 : pi === 1 ? 1.5 : 5;
                    const stackedOffset =
                      pi === 0 ? "-12px" : pi === 1 ? "0px" : "12px";
                    const stackedRot = pi === 0 ? -6 : pi === 1 ? 0 : 6;

                    return (
                      <motion.div
                        key={src + pi}
                        animate={{
                          x: isActive ? fannedOffset : stackedOffset,
                          y: isActive ? (pi === 1 ? -8 : 0) : pi * -2,
                          rotate: isActive ? fannedRot : stackedRot,
                          scale: isActive ? 1 : 0.88,
                        }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        style={{ zIndex: pi === 1 ? 20 : 10 + pi }}
                        className="absolute bottom-0 aspect-[4/5] w-32 overflow-hidden rounded-2xl border border-white/25 bg-[#1D1B1E] shadow-2xl sm:w-36"
                      >
                        <Image
                          src={src}
                          alt={`${lab.title} preview ${pi + 1}`}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
