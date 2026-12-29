"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Paintbrush, Sparkles } from "lucide-react";

const StickerSandbox = dynamic(
  () => import("./StickerSandbox").then((m) => m.StickerSandbox),
  { ssr: false }
);

const DoodleCanvas = dynamic(
  () => import("./DoodleCanvas").then((m) => m.DoodleCanvas),
  { ssr: false }
);

type TabId = "sandbox" | "doodle";

const TABS: { id: TabId; label: string; icon: typeof Sparkles }[] = [
  { id: "sandbox", label: "Tech Stack Pit", icon: Sparkles },
  { id: "doodle", label: "Graffiti Wall", icon: Paintbrush },
];

/**
 * Compact Tabbed Interactive Playground
 * Lazy-mounts StickerSandbox & DoodleCanvas only when scrolled near the viewport
 * so initial load stays ultra-fast with zero wasted DOM/JS work.
 */
export function PlaygroundSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<TabId>("sandbox");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || ready) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "500px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      id="playground"
      aria-label="Interactive playground"
      className="border-t border-ink/10 bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Pill Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            Take a break · Interactive Playground
          </p>

          <div
            role="tablist"
            aria-label="Playground mode"
            className="inline-flex rounded-full border border-ink/12 bg-paper-2 p-1"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setReady(true);
                    setActive(tab.id);
                  }}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${
                    isSelected ? "text-acc-fg" : "text-ink/70 hover:text-ink"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="playground-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-acc shadow-[0_6px_18px_-8px_rgba(98,176,0,0.55)]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Interactive Toy */}
        {ready ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {active === "sandbox" ? (
                <StickerSandbox embedded />
              ) : (
                <DoodleCanvas embedded />
              )}
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="h-[460px] w-full rounded-[26px] border border-ink/10 bg-paper-2 sm:h-[560px]" />
        )}
      </div>
    </section>
  );
}
