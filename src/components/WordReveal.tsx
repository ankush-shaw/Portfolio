"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface WordRevealProps {
  text: string;
  className?: string;
  italicWords?: string[];
  inheritColor?: boolean;
}

function RevealWord({
  word,
  range,
  progress,
  italic,
  inheritColor,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  italic: boolean;
  inheritColor?: boolean;
}) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.24em] inline-block ${
        italic
          ? inheritColor
            ? "font-serif italic font-normal"
            : "font-serif italic font-normal text-[#FF4D1F]"
          : ""
      }`}
    >
      {word}
    </motion.span>
  );
}

export function WordReveal({
  text,
  className = "",
  italicWords = [],
  inheritColor = false,
}: WordRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.88", "end 0.45"],
  });

  const words = text.split(" ");
  const highlights = new Set(italicWords.map((w) => w.toLowerCase()));

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,—!?]/g, "").toLowerCase();
        const start = idx / words.length;
        const end = Math.min(start + 1.5 / words.length, 1);
        return (
          <RevealWord
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
            italic={highlights.has(clean)}
            inheritColor={inheritColor}
          />
        );
      })}
    </p>
  );
}
