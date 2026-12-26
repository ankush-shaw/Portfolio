"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

export function TechMarquee() {
  const items = [...PROFILE.tickerItems, ...PROFILE.tickerItems];

  return (
    <div className="space-y-10">
      {/* Honest Platform / Skill Badges (ashishtewari.in) */}
      <div className="flex flex-wrap items-center gap-2.5">
        {PROFILE.platformCounts.map((item) => (
          <div
            key={item.name}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#111013]/12 bg-white px-4 py-2 text-xs font-medium text-[#111013] transition hover:-translate-y-0.5 hover:border-[#FF4D1F]/50"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1F]" />
            <span>{item.name}</span>
            <span className="font-mono text-[10px] italic text-[#666057]">
              {item.count}
            </span>
          </div>
        ))}
      </div>

      {/* Smooth Continuous Rolling Ticker (Framer Motion — always glides!) */}
      <div className="relative overflow-hidden rounded-full bg-[#111013] py-4 text-[#F4F1EB] shadow-[0_14px_34px_-18px_rgba(17,16,19,0.45)]">
        {/* Soft edge fade masks so text never hard-clips */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#111013] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#111013] to-transparent" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 will-change-transform"
        >
          {items.map((tool, i) => (
            <span
              key={`${tool}-${i}`}
              className="flex items-center gap-8 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.18em]"
            >
              <span className="transition-colors hover:text-[#FF4D1F]">
                {tool}
              </span>
              <span className="text-[#FF4D1F]">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
