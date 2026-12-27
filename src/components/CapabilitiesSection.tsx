"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CheckCircle2, Copy, Terminal } from "lucide-react";
import { toast } from "sonner";
import { CAPABILITIES } from "@/data/portfolio";

/**
 * Capabilities / Services — Sliding Highlight Bar (ashishtewari.in video 00:27.0)
 * + Sticky Right Preview Dock (01/04 -> 04/04) with Overview <-> Copyable Code toggle.
 */
export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const [dockTab, setDockTab] = useState<"code" | "overview">("code");
  const [copied, setCopied] = useState(false);
  const activeIdx = CAPABILITIES.findIndex((c) => c.id === activeId);
  const active = CAPABILITIES[activeIdx] ?? CAPABILITIES[0];

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(active.snippet.join("\n"));
      setCopied(true);
      toast.success(`Copied ${active.title} snippet`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy snippet");
    }
  };

  return (
    <section
      id="capabilities"
      className="relative overflow-x-clip bg-ink py-24 text-paper sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-acc-soft">
              Capabilities &amp; Focus Areas
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">
              Four things I{" "}
              <span className="font-serif italic font-light text-acc">
                build &amp; explore.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A8A095]">
            Hover or click any row to inspect tools, deliverables, and sample
            implementation patterns.
          </p>
        </div>

        <div className="mt-10 grid min-w-0 gap-10 lg:grid-cols-12">
          {/* Left: Sliding Highlight Bar Rows */}
          <div className="min-w-0 divide-y divide-white/12 border-b border-white/12 lg:col-span-7">
            {CAPABILITIES.map((cap) => {
              const isSelected = cap.id === activeId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  data-cursor="dot"
                  onMouseEnter={() => setActiveId(cap.id)}
                  onClick={() => setActiveId(cap.id)}
                  className="relative flex w-full items-center justify-between gap-4 rounded-xl px-4 py-7 text-left transition cursor-pointer sm:px-6"
                >
                  {/* Shared Sliding Highlight Bar (ashish video 00:28.40) */}
                  {isSelected && (
                    <motion.span
                      layoutId="capabilitySlidingBar"
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl bg-acc"
                    />
                  )}

                  <div className="relative z-10 flex items-baseline gap-5">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-ink" : "text-acc"
                      }`}
                    >
                      {cap.index}
                    </span>
                    <div>
                      <h3
                        className={`font-display text-2xl font-bold tracking-tight sm:text-3xl ${
                          isSelected ? "text-acc-fg" : "text-paper"
                        }`}
                      >
                        {cap.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs ${
                          isSelected ? "text-acc-fg/80" : "text-[#9E978E]"
                        }`}
                      >
                        {cap.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`relative z-10 hidden font-mono text-[10px] uppercase tracking-[0.14em] sm:inline ${
                      isSelected ? "text-ink" : "text-[#9E978E]"
                    }`}
                  >
                    {cap.metric.value}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Sticky Preview Dock */}
          <div className="min-w-0 lg:col-span-5">
            <div className="sticky top-28 min-w-0 overflow-hidden rounded-[24px] border border-white/12 bg-[#1A181D] p-5 sm:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] text-acc-cream">
                      <Terminal className="h-3 w-3 text-acc" />
                      {active.index} / 0{CAPABILITIES.length}
                    </span>
                    <span
                      className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold text-ink"
                      style={{ backgroundColor: active.tint }}
                    >
                      {active.metric.label}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#CFC8BE]">
                    {active.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-2">
                    <div className="inline-flex rounded-full border border-white/12 bg-white/[0.04] p-0.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                      {(["code", "overview"] as const).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setDockTab(tab)}
                          className={`rounded-full px-3 py-1 transition cursor-pointer ${
                            dockTab === tab
                              ? "bg-acc text-acc-fg font-bold"
                              : "text-paper/65 hover:text-paper"
                          }`}
                        >
                          {tab === "code" ? "Code" : "Scope"}
                        </button>
                      ))}
                    </div>

                    {dockTab === "code" && (
                      <button
                        type="button"
                        onClick={copySnippet}
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-paper/75 transition hover:border-acc hover:text-acc cursor-pointer"
                      >
                        {copied ? (
                          <Check className="h-3 w-3 text-acc" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        {copied ? "Copied" : "Copy"}
                      </button>
                    )}
                  </div>

                  {dockTab === "code" ? (
                    <div className="mt-3 w-full max-w-full overflow-x-auto rounded-2xl border border-white/10 bg-[#0D0C0F] p-4 font-mono text-[10.5px] leading-relaxed text-[#E7E2DA] sm:text-[11px]">
                      {active.snippet.map((line, i) => (
                        <div key={i} className="whitespace-pre">
                          <span className="mr-3 select-none text-[#5E5851]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {line}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <ul className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-[#0D0C0F] p-4">
                      {active.deliverables.map((d) => (
                        <li
                          key={d}
                          className="flex items-center gap-2.5 text-xs font-medium text-paper"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-acc" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {active.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] text-[#D8D1C7]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
