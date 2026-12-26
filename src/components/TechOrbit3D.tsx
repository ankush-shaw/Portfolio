"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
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
      PROFILE.orbitNodes.forEach((node, i) => {
        const el = nodeRefs.current[i];
        if (!el) return;
        const radiusX = node.ring === 2 ? 156 : 94;
        const radiusZ = node.ring === 2 ? 128 : 78;
        const rad =
          (node.angleDeg * Math.PI) / 180 + yaw * (node.ring === 2 ? 1 : -1.25);

        const x3 = Math.cos(rad) * radiusX;
        const z3 = Math.sin(rad) * radiusZ;
        const y3 = Math.sin(rad * 1.1) * (node.ring === 2 ? 18 : -10);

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
      });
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

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) start();
      },
      { threshold: 0.02 }
    );
    io.observe(stage);

    start();
    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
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

  const activeNode =
    PROFILE.orbitNodes.find((n) => n.id === activeId) ?? PROFILE.orbitNodes[0];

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
              stroke="rgba(255,250,245,0.28)"
              strokeWidth="1"
            />
            <ellipse
              ref={innerRingRef}
              cx="0"
              cy="0"
              rx="94"
              ry="44"
              fill="none"
              stroke="rgba(255,250,245,0.34)"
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
              stroke="rgba(255,250,245,0.16)"
              strokeWidth="0.9"
            />
          </g>
        </svg>

        {/* Center Core Beacon (no expensive per-frame backdrop-blur over live canvas) */}
        <div className="pointer-events-none relative flex h-12 w-12 items-center justify-center rounded-full border border-white/55 bg-white/20 shadow-[0_0_32px_rgba(255,250,245,0.35)]">
          <span className="animate-pulse-ring absolute inset-0 rounded-full border border-white/60" />
          <span className="font-mono text-[9px] font-semibold tracking-wider text-white">
            CORE
          </span>
        </div>

        {/* Orbiting Clickable Nodes (no backdrop-blur = 10× smoother GPU!) */}
        {PROFILE.orbitNodes.map((node, i) => {
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              type="button"
              onClick={() => setActiveId(node.id)}
              className={`absolute flex items-center justify-center rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] transition-colors duration-200 will-change-transform cursor-pointer ${
                isActive
                  ? "border-white bg-[#FFFAF5] text-[#C8330E] shadow-[0_0_24px_rgba(255,250,245,0.7)]"
                  : "border-white/50 bg-[#D93D16]/75 text-white hover:border-white hover:bg-[#FFFAF5]/28"
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Live Telemetry Pill */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="mt-1 inline-flex max-w-xs items-center gap-2 rounded-full border border-white/30 bg-[#1D0902]/32 px-4 py-1.5 text-center"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFAF5]" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#FFFAF5]">
            {activeNode.fullName}
          </span>
          <span className="text-white/50">·</span>
          <span className="truncate text-[10px] text-white/90">
            {activeNode.layer}
          </span>
        </motion.div>
      </AnimatePresence>

      <p className="mt-2 max-w-[290px] text-center text-[11px] leading-snug text-white/85">
        {activeNode.detail}
      </p>

      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.22em] text-white/65">
        Drag to orbit · Click node
      </p>
    </div>
  );
}
