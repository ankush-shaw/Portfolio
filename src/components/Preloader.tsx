"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

/**
 * Short session-gated var(--acc) preloader that fades cleanly over the
 * already-mounted hero (inspired by jab.dev + ashishtewari.in).
 */
export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (sessionStorage.getItem("ankush_preloader_seen")) return;
      sessionStorage.setItem("ankush_preloader_seen", "1");
      setVisible(true);
      const timer = setTimeout(() => setVisible(false), 950);
      return () => clearTimeout(timer);
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background:
              "radial-gradient(75% 95% at 42% 38%, var(--acc-glow-1) 0%, var(--acc-glow-2) 30%, var(--acc-glow-3) 65%, var(--acc-deep) 100%)",
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-acc p-6 text-acc-fg sm:p-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em]">
            <span>{PROFILE.brand}</span>
            <span>{PROFILE.availabilityShort}</span>
          </div>

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3rem,10vw,8rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em]"
          >
            {PROFILE.firstName}
            <span className="font-serif italic font-normal lowercase">
              .{PROFILE.lastName.toLowerCase()}
            </span>
          </motion.div>

          <div className="flex items-center gap-4">
            <div className="h-[2px] w-44 overflow-hidden bg-ink/20">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-ink"
              />
            </div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-acc-fg/75">
              Loading
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
