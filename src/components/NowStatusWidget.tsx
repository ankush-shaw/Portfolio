"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Clock, Moon, Sparkles, Sun, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useContactModal } from "./ContactModal";

interface NowStatusWidgetProps {
  /** "hero" sits on bright Acid-Lime canvas and opens downward; "footer" sits on dark Obsidian and opens upward. */
  variant: "hero" | "footer";
}

function getISTSnapshot() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  const hourNum = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: PROFILE.timezone,
      hour: "2-digit",
      hour12: false,
    }).format(now)
  );

  const isDay = hourNum >= 6 && hourNum < 19;
  const mood =
    hourNum >= 6 && hourNum < 12
      ? "Morning build session"
      : hourNum >= 12 && hourNum < 17
      ? "Afternoon flow"
      : hourNum >= 17 && hourNum < 22
      ? "Evening shipping"
      : "Late-night tinkering";

  return { time, isDay, mood };
}

/**
 * Live Kolkata / IST Clock + Interactive "Now Building" Status Card
 * Updates every second when visible; opens a compact status popover on click.
 */
export function NowStatusWidget({ variant }: NowStatusWidgetProps) {
  const { openModal } = useContactModal();
  const [open, setOpen] = useState(false);
  const [snapshot, setSnapshot] = useState<{
    time: string;
    isDay: boolean;
    mood: string;
  } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      try {
        setSnapshot(getISTSnapshot());
      } catch {
        setSnapshot({ time: "12:00:00", isDay: true, mood: "Building" });
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isHero = variant === "hero";
  const timeText = snapshot?.time ?? "--:--:--";
  const isDay = snapshot?.isDay ?? true;
  const mood = snapshot?.mood ?? "Active in Kolkata";

  return (
    <div ref={wrapRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition cursor-pointer ${
          isHero
            ? "border-acc-fg/20 bg-acc-fg/8 text-acc-fg hover:border-acc-fg/45 hover:bg-acc-fg/14"
            : "border-white/15 bg-white/[0.04] text-paper/85 hover:border-acc/60 hover:bg-white/[0.08] hover:text-paper"
        }`}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
              isHero ? "bg-acc-fg" : "bg-acc"
            }`}
          />
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              isHero ? "bg-acc-fg" : "bg-acc"
            }`}
          />
        </span>
        <span className="tabular-nums font-semibold">{timeText}</span>
        <span className="opacity-65">IST</span>
        <span
          className={`hidden h-3 w-px sm:inline-block ${
            isHero ? "bg-acc-fg/25" : "bg-white/20"
          }`}
        />
        <span className="hidden opacity-80 sm:inline">Now</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Live status and current focus"
            initial={{ opacity: 0, y: isHero ? -8 : 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isHero ? -6 : 6, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={`z-40 w-[min(310px,calc(100vw-2.5rem))] rounded-[20px] border border-white/14 bg-ink/95 p-4 text-left text-paper shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] backdrop-blur-2xl ${
              isHero
                ? "absolute right-0 top-[calc(100%+10px)]"
                : "absolute bottom-[calc(100%+12px)] left-0 sm:left-auto sm:right-0"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-acc">
                  {isDay ? (
                    <Sun className="h-3 w-3" />
                  ) : (
                    <Moon className="h-3 w-3" />
                  )}
                  Kolkata · {PROFILE.timezoneLabel}
                </p>
                <p className="mt-1 font-display text-2xl font-bold tabular-nums tracking-tight text-paper">
                  {timeText}
                </p>
                <p className="text-[11px] text-paper/65">{mood}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close status card"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 text-paper/70 transition hover:border-acc hover:text-acc cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 border-t border-white/12 pt-3.5">
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-acc" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-paper/75">
                    Now Building
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-paper/90">
                    Interactive React &amp; TypeScript interfaces, this
                    portfolio&apos;s v2 motion polish, and exploring full-stack
                    &amp; Web3 (Stellar/Soroban) workflows.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-acc/20 bg-acc/10 px-3 py-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-acc" />
                <p className="text-[11px] font-medium text-paper">
                  {PROFILE.availability}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openModal("internship");
              }}
              className="mt-3.5 inline-flex w-full items-center justify-between rounded-full bg-acc px-4 py-2 text-xs font-bold text-acc-fg transition hover:bg-acc-soft cursor-pointer"
            >
              <span>Say hello / Collaborate</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
