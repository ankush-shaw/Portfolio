"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

/**
 * #3 Interactive 3D Tech Orbit / System Graph (60fps zero-rerender edition!)
 * - Drives all node transforms & SVG ellipse radii directly via DOM refs inside rAF
 *   (ZERO React re-renders per frame!)
 * - Pauses rAF cleanly via IntersectionObserver when scrolled off-screen
 * - Drag anywhere to spin with momentum inertia; click any node to inspect
 */
export function TechOrbit3D() {
  const [activeId, setActiveId] = useState<string>(PROFILE.orbitNodes[0].id);
  const stageRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const outerRingRef = useRef<SVGEllipseElement>(null);
  const innerRingRef = useRef<SVGEllipseElement>(null);
  const crossRingRef = useRef<SVGEllipseElement>(null);

  const activeIdRef = useRef(activeId);
  activeIdRef.current = activeId;

  const yawRef = useRef(0);
  const pitchRef = useRef(0.42);
  const dragging = useRef(false);
  const lastPtr = useRef({ x: 0, y: 0 });
  const vel = useRef(0.0042);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = true;
    let rafId = 0;

    const applyFrame = () => {
      const yaw = yawRef.current;
      const pitch = pitchRef.current;
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);

      // Update SVG orbital ring radii directly
      outerRingRef.current?.setAttribute(
        "ry",
        Math.max(42, 128 * sinP + 20).toFixed(1)
      );
      innerRingRef.current?.setAttribute(
        "ry",
        Math.max(28, 78 * sinP + 12).toFixed(1)
      );
      crossRingRef.current?.setAttribute(
        "ry",
        Math.max(30, 82 * sinP).toFixed(1)
      );

      // Update every orbiting button directly via GPU transform (zero React re-render!)
      const active = activeIdRef.current;
      const positions: Array<{ el: HTMLDivElement; x: number; y: number; zRot: number }> = [];

      PROFILE.orbitNodes.forEach((node, i) => {
        const el = nodeRefs.current[i];
        if (!el) return;
        const radiusX = node.ring === 2 ? 162 : 88;
        const radiusZ = node.ring === 2 ? 142 : 70;
        const rad =
          (node.angleDeg * Math.PI) / 180 + yaw * (node.ring === 2 ? 1 : -1.25);

        const x3 = Math.cos(rad) * radiusX;
        const z3 = Math.sin(rad) * radiusZ;
        const y3 = Math.sin(rad * 1.1) * (node.ring === 2 ? 24 : -14);

        const yRot = y3 * cosP - z3 * sinP;
        const zRot = y3 * sinP + z3 * cosP;

        const perspective = 520;
        const scale = perspective / (perspective + zRot);
        const isActive = node.id === active;

        const x = x3 * scale;
        const y = yRot * scale;
        const s = scale * (isActive ? 1.14 : 1);
        const opacity = isActive ? 1 : Math.max(0.55, Math.min(1, 0.85 - zRot / 380));

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(2);
        el.style.zIndex = String(isActive ? 40 : Math.round(20 - zRot / 10));
        el.style.pointerEvents = "auto";
        positions.push({ el, x, y, zRot });
      });

      // Front-most node wins touch/click hit area when two orbiting pills cross in 2D
      for (let i = 0; i < positions.length; i++) {
        for (let j = i + 1; j < positions.length; j++) {
          const a = positions[i];
          const b = positions[j];
          if (Math.hypot(a.x - b.x, a.y - b.y) < 62) {
            if (a.zRot > b.zRot) a.el.style.pointerEvents = "none";
            else b.el.style.pointerEvents = "none";
          }
        }
      }
    };

    // Draw initial positions immediately
    applyFrame();
    if (reduced) return;

    const tick = () => {
      if (!inView) {
        rafId = 0;
        return;
      }
      if (!dragging.current) {
        yawRef.current += vel.current;
        vel.current += (0.0038 - vel.current) * 0.03;
      }
      applyFrame();
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!rafId && inView) rafId = requestAnimationFrame(tick);
    };

    let startTimer: ReturnType<typeof setTimeout> | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !startTimer) start();
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

    startTimer = setTimeout(() => {
      startTimer = null;
      if (inView) start();
    }, 650);

    return () => {
      if (startTimer) clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-orbit-node]")) return;
    dragging.current = true;
    lastPtr.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastPtr.current.x;
    const dy = e.clientY - lastPtr.current.y;
    lastPtr.current = { x: e.clientX, y: e.clientY };
    yawRef.current += dx * 0.009;
    pitchRef.current = Math.max(0.18, Math.min(0.95, pitchRef.current + dy * 0.006));
    vel.current = Math.max(-0.04, Math.min(0.04, dx * 0.002));
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const activeIndex = Math.max(
    0,
    PROFILE.orbitNodes.findIndex((n) => n.id === activeId)
  );
  const activeNode = PROFILE.orbitNodes[activeIndex] ?? PROFILE.orbitNodes[0];

  const stepNode = (dir: 1 | -1) => {
    const next =
      (activeIndex + dir + PROFILE.orbitNodes.length) %
      PROFILE.orbitNodes.length;
    setActiveId(PROFILE.orbitNodes[next].id);
  };

  return (
    <div className="flex flex-col items-center">
      {/* Draggable 3D Orbital Stage */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative flex h-[280px] w-full max-w-[390px] touch-none select-none items-center justify-center sm:h-[310px]"
        aria-label="Interactive 3D tech orbit"
      >
        {/* Tilted Concentric Guide Rings */}
        <svg
          viewBox="0 0 380 280"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <g transform="translate(190 140)">
            <ellipse
              ref={outerRingRef}
              cx="0"
              cy="0"
              rx="156"
              ry="72"
              fill="none"
              stroke="rgba(15,18,14,0.22)"
              strokeWidth="1"
            />
            <ellipse
              ref={innerRingRef}
              cx="0"
              cy="0"
              rx="94"
              ry="44"
              fill="none"
              stroke="rgba(15,18,14,0.28)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <ellipse
              ref={crossRingRef}
              cx="0"
              cy="0"
              rx="132"
              ry="34"
              transform="rotate(-22)"
              fill="none"
              stroke="rgba(15,18,14,0.14)"
              strokeWidth="0.9"
            />
          </g>
        </svg>

        {/* Center Core Beacon */}
        <div className="pointer-events-none relative flex h-12 w-12 items-center justify-center rounded-full border border-ink/40 bg-ink text-acc shadow-[0_0_24px_rgba(15,18,14,0.22)]">
          <span className="animate-pulse-ring absolute inset-0 rounded-full border border-ink/45" />
          <span className="font-mono text-[9px] font-semibold tracking-wider">
            CORE
          </span>
        </div>

        {/* Orbiting Clickable Nodes (aria-hidden so screen readers & target-size use the stationary prev/next controls below) */}
        {PROFILE.orbitNodes.map((node, i) => {
          const isActive = node.id === activeId;
          return (
            <div
              key={node.id}
              data-orbit-node
              aria-hidden="true"
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              onClick={() => setActiveId(node.id)}
              className={`absolute flex min-h-[32px] min-w-[38px] items-center justify-center rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] transition-colors duration-200 will-change-transform cursor-pointer ${
                isActive
                  ? "border-ink bg-ink text-acc shadow-[0_8px_24px_rgba(15,18,14,0.32)]"
                  : "border-ink/25 bg-paper/90 text-ink hover:border-ink hover:bg-ink hover:text-acc"
              }`}
            >
              {node.label}
            </div>
          );
        })}
      </div>

      {/* Live Telemetry Pill + Stationary Keyboard/Touch Controls */}
      <div className="mt-1 inline-flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => stepNode(-1)}
          aria-label="Previous technology"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 bg-ink text-paper/85 transition hover:border-ink hover:text-acc cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="inline-flex max-w-[230px] items-center gap-2 rounded-full border border-ink/20 bg-ink px-4 py-1.5 text-center sm:max-w-xs"
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-acc" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-acc-cream">
              {activeNode.fullName}
            </span>
            <span className="text-white/40">·</span>
            <span className="truncate text-[10px] text-white/80">
              {activeNode.layer}
            </span>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={() => stepNode(1)}
          aria-label="Next technology"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink/20 bg-ink text-paper/85 transition hover:border-ink hover:text-acc cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-ink/80">
        Drag to orbit · Click node
      </p>
    </div>
  );
}
