"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export function ElevationMeter() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [pct, setPct] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => setPct(Math.round(v * 100)));
  }, [scrollYProgress]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-3.5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 mix-blend-difference xl:flex"
    >
      <span className="font-mono text-[9px] tracking-[0.22em] text-[#F4F1EB] [writing-mode:vertical-rl]">
        SCROLL
      </span>
      <div className="relative h-28 w-[1.5px] bg-[#F4F1EB]/28">
        <motion.div
          style={{ scaleY: smooth, transformOrigin: "top" }}
          className="h-full w-full bg-[#F4F1EB]"
        />
      </div>
      <span className="font-mono text-[9px] tabular-nums text-[#F4F1EB]">
        {String(pct).padStart(3, "0")}
      </span>
    </div>
  );
}
