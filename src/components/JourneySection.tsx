"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/portfolio";

const AMBIENT_PHOTOS = [
  { src: "/images/project-pulseboard.jpg", side: "left", top: "18%", rot: -6, w: "w-32 sm:w-44" },
  { src: "/images/project-relay.jpg", side: "right", top: "24%", rot: 5, w: "w-28 sm:w-40" },
  { src: "/images/project-opspulse.jpg", side: "left", top: "62%", rot: 4, w: "w-24 sm:w-36" },
  { src: "/images/hero-studio.jpg", side: "right", top: "60%", rot: -5, w: "w-32 sm:w-44" },
];

/**
 * Scroll-Pinned Color-Morphing Journey Stage (exact guiferreira.com video 00:02.0 -> 00:09.5):
 * - Pins the viewport across 5 achievements as you scroll
 * - Smoothly morphs background #111013 -> #403C38 -> #C9C2B6 -> #E4DDD0 -> #F4F1EB
 * - Gaussian blur dissolve (blur 8px -> 0px) between milestones
 * - Flanking tilted cards drift outward in subtle parallax depth
 */
export function JourneySection() {
  const wrapperRef = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(
      ACHIEVEMENTS.length - 1,
      Math.max(0, Math.floor(latest * ACHIEVEMENTS.length))
    );
    if (next !== idx) setIdx(next);
  });

  const driftLeftX = useTransform(scrollYProgress, [0, 1], [-12, -52]);
  const driftRightX = useTransform(scrollYProgress, [0, 1], [12, 52]);
  const driftY = useTransform(scrollYProgress, [0, 1], [28, -36]);

  const current = ACHIEVEMENTS[idx] ?? ACHIEVEMENTS[0];

  const jumpTo = (targetIdx: number) => {
    setIdx(targetIdx);
    const el = wrapperRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const targetTop =
      el.offsetTop +
      totalScrollable * ((targetIdx + 0.35) / ACHIEVEMENTS.length);
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  return (
    <section
      id="achievements"
      ref={wrapperRef}
      style={{ backgroundColor: current.bg, color: current.fg }}
      className="relative h-[320vh] transition-colors duration-700 ease-out"
    >
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden py-20 sm:py-24">
        {/* Drifting Ambient Parallax Cards (desktop/tablet) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
        >
          {AMBIENT_PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.src}
              style={{
                top: photo.top,
                [photo.side]: i < 2 ? "5%" : "11%",
                x: photo.side === "left" ? driftLeftX : driftRightX,
                y: driftY,
                rotate: photo.rot + (idx % 2 === 0 ? 1.5 : -1.5),
              }}
              animate={{
                opacity: i % 2 === idx % 2 ? 0.85 : 0.42,
                scale: i % 2 === idx % 2 ? 1.04 : 0.86,
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute ${photo.w} aspect-[4/3] overflow-hidden rounded-xl border border-white/25 shadow-2xl`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="180px"
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Top Counter */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
            <Award className="h-4 w-4 text-[#FF4D1F]" />
            <span style={{ color: current.muted }}>
              Achievements &amp; Journey
            </span>
          </div>
          <span
            className="font-mono text-xs font-semibold tabular-nums"
            style={{ color: current.muted }}
          >
            {current.index}
          </span>
        </div>

        {/* Centered Blur-Dissolve Quote / Milestone */}
        <div className="relative z-10 mx-auto w-full max-w-3xl px-6 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, filter: "blur(9px)", y: 16 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(9px)", y: -16 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block rounded-full bg-[#FF4D1F] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FFFAF5]">
                {current.badge} · {current.year}
              </span>

              <h2 className="mt-6 font-serif text-3xl font-light leading-[1.12] tracking-[-0.02em] sm:text-5xl lg:text-[3.6rem]">
                {current.title}
              </h2>

              <p
                className="mx-auto mt-5 max-w-xl text-sm leading-relaxed sm:text-base"
                style={{ color: current.muted }}
              >
                {current.detail}
              </p>

              <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF4D1F]">
                {current.org}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Interactive Index Dots */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 gap-3 border-t border-current/15 pt-5 sm:grid-cols-5">
            {ACHIEVEMENTS.map((item, i) => {
              const active = i === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(i)}
                  className={`text-left transition cursor-pointer ${
                    active ? "opacity-100" : "opacity-45 hover:opacity-85"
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
      </div>
    </section>
  );
}
