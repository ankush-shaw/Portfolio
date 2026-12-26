"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "link" | "view-case" | "dot";

/**
 * Fine-pointer custom cursor inspired by ashishtewari.in:
 * - Default: crisp small dark/vermilion ring dot
 * - Link/button: expands softly into translucent vermilion circle
 * - data-cursor="view-case": solid #ff4d1f circular badge reading "View case"
 * - data-cursor="dot": crisp solid #ff4d1f dot (for dark capability rows)
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-ready");

    let rafId = 0;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.22;
      pos.current.y += (target.current.y - pos.current.y) * 0.22;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const onMove = (e: PointerEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      setHidden(false);

      const el = e.target as HTMLElement | null;
      if (!el) return;

      const custom = el.closest("[data-cursor]") as HTMLElement | null;
      if (custom) {
        const val = custom.dataset.cursor;
        if (val === "view-case") {
          setMode("view-case");
          return;
        }
        if (val === "dot") {
          setMode("dot");
          return;
        }
      }

      if (el.closest("a, button, [role='button']")) {
        setMode("link");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => setHidden(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("custom-cursor-ready");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  const sizeClass =
    mode === "view-case"
      ? "h-20 w-20 bg-[#FF4D1F] text-[#FFFAF5] shadow-lg"
      : mode === "link"
      ? "h-10 w-10 bg-[#FF4D1F]/22 border border-[#FF4D1F]/70 backdrop-blur-[1px]"
      : mode === "dot"
      ? "h-3.5 w-3.5 bg-[#FF4D1F]"
      : "h-2.5 w-2.5 bg-[#FF4D1F]";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[95] flex items-center justify-center rounded-full transition-[width,height,background-color,opacity,border-color] duration-200 ease-out ${sizeClass} ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      {mode === "view-case" && (
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
          View
        </span>
      )}
    </div>
  );
}
