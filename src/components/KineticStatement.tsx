"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Kinetic Statement Band (jab.dev frame-by-frame reverse-engineered):
 * Scroll-linked pinned sequence featuring:
 * 1. Dark #111013 -> Vermilion #ff4d1f diagonal clip-path wipe
 * 2. Masked bottom-up typography reveal
 * 3. Center black dot expanding back to dark with only key words glowing in #ff4d1f
 */
export function KineticStatement() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // 0.0 -> 0.35: diagonal vermilion wipe opens
  const wipeClip = useTransform(
    scrollYProgress,
    [0.08, 0.34],
    [
      "polygon(0% 0%, 0% 0%, 0% 0%)",
      "polygon(0% 0%, 240% 0%, 0% 240%)",
    ]
  );

  // 0.62 -> 0.90: center obsidian circle iris expands back to dark
  const dotRadius = useTransform(scrollYProgress, [0.64, 0.92], ["0%", "150%"]);

  const line1Y = useTransform(scrollYProgress, [0, 0.14], ["0%", "0%"]);
  const line2Y = useTransform(scrollYProgress, [0.16, 0.38], ["100%", "0%"]);
  const line3Y = useTransform(scrollYProgress, [0.34, 0.56], ["100%", "0%"]);
  const accentScale = useTransform(scrollYProgress, [0.54, 0.7], [0.92, 1.04]);

  const finalOpacity = useTransform(scrollYProgress, [0.78, 0.94], [0, 1]);

  return (
    <section ref={wrapperRef} className="relative h-[220vh] bg-[#111013]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        {/* Layer 1: Initial Dark Canvas */}
        <div className="dot-matrix-dark absolute inset-0 flex items-center justify-center bg-[#111013] px-6">
          <div className="max-w-5xl text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9E978E]">
              How I approach engineering
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,6.8vw,6.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#F4F1EB]">
              <span className="block overflow-hidden">
                <motion.span style={{ y: line1Y }} className="block">
                  I build what I{" "}
                  <span className="text-[#FF4D1F]">learn,</span>
                </motion.span>
              </span>
            </h2>
          </div>
        </div>

        {/* Layer 2: Diagonal Vermilion Clip-Path Wipe */}
        <motion.div
          style={{ clipPath: wipeClip }}
          className="absolute inset-0 flex items-center justify-center bg-[#FF4D1F] px-6 text-[#111013]"
        >
          <div className="max-w-5xl text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#111013]/70">
              How I approach engineering
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,6.8vw,6.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em]">
              <span className="block">I build what I learn,</span>
              <span className="block overflow-hidden">
                <motion.span style={{ y: line2Y }} className="block">
                  turn rough ideas into
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  style={{ y: line3Y, scale: accentScale }}
                  className="block font-serif italic font-normal lowercase tracking-[-0.02em] text-[#FFFAF5]"
                >
                  working software.
                </motion.span>
              </span>
            </h2>
          </div>
        </motion.div>

        {/* Layer 3: Expanding Center Obsidian Dot Back to Dark */}
        <motion.div
          style={{
            clipPath: useTransform(dotRadius, (r) => `circle(${r} at 50% 50%)`),
          }}
          className="dot-matrix-dark absolute inset-0 flex items-center justify-center bg-[#111013] px-6"
        >
          <motion.div style={{ opacity: finalOpacity }} className="max-w-5xl text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9E978E]">
              Principle
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.4rem,6.8vw,6.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em] text-[#F4F1EB]">
              <span className="block">
                I build what I{" "}
                <span className="text-[#FF4D1F]">learn,</span>
              </span>
              <span className="block">turn rough ideas into</span>
              <span className="block">
                <span className="font-serif italic font-normal lowercase text-[#FF4D1F]">
                  working
                </span>{" "}
                software.
              </span>
            </h2>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
