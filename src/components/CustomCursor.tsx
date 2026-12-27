"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "link" | "view-case" | "open" | "dot" | "paint";

/**
 * Fine-pointer custom cursor inspired by ashishtewari.in:
 * - Default: crisp small dark/vermilion ring dot
 * - Link/button: expands softly into translucent vermilion circle
 * - data-cursor="view-case": solid var(--acc) circular badge reading "View"
 * - data-cursor="open": solid var(--acc) pill badge reading "OPEN ↗"
 * - data-cursor="dot": crisp solid var(--acc) dot (for dark capability rows)
 * - data-cursor="paint": matches active DoodleCanvas brush color & width!
 */
export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: -100, y: -100 });
  const target = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [paintMeta, setPaintMeta] = useState<{ color: string; size: number }>({
    color: "#b8f21d",
    size: 10,
  });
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
        if (val === "open") {
          setMode("open");
          return;
        }
        if (val === "dot") {
          setMode("dot");
          return;
        }
        if (val === "paint") {
          setMode("paint");
          const color = custom.dataset.cursorColor || "#b8f21d";
          const size = Math.max(8, Number(custom.dataset.cursorSize) || 10);
          setPaintMeta((prev) =>
            prev.color === color && prev.size === size ? prev : { color, size }
          );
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
      ? "h-20 w-20 bg-acc text-acc-fg shadow-lg"
      : mode === "open"
      ? "h-9 px-3.5 bg-acc text-acc-fg shadow-[0_10px_28px_-6px_rgba(107,158,8,0.55)]"
      : mode === "paint"
      ? "ring-1 ring-white/55"
      : mode === "link"
      ? "h-10 w-10 bg-acc/22 border border-acc/70 backdrop-blur-[1px]"
      : mode === "dot"
      ? "h-3.5 w-3.5 bg-acc"
      : "h-2.5 w-2.5 bg-acc";

  const paintStyle =
    mode === "paint"
      ? {
          width: paintMeta.size,
          height: paintMeta.size,
          backgroundColor: paintMeta.color,
          boxShadow: `0 0 14px ${paintMeta.color}`,
        }
      : undefined;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={paintStyle}
      className={`pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full whitespace-nowrap transition-[width,height,padding,background-color,opacity,border-color] duration-200 ease-out ${sizeClass} ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      {mode === "view-case" && (
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em]">
          View
        </span>
      )}
      {mode === "open" && (
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
          Open ↗
        </span>
      )}
    </div>
  );
}
