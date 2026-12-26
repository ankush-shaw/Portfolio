"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE, type OrbitNode } from "@/data/portfolio";

/**
 * #3 Interactive 3D Tech Orbit / System Graph
 * - Smoothly auto-orbits in 3D space with true perspective projection
 * - Drag anywhere on the orbit to spin with momentum inertia
 * - Click any node (REACT, TS, JS, CSS, PY, WEB3, IOT) to illuminate & read its real spec
 */
export function TechOrbit3D() {
  const [activeId, setActiveId] = useState<string>(PROFILE.orbitNodes[0].id);
  const [yaw, setYaw] = useState(0);
  const [pitch, setPitch] = useState(0.42);
  const dragging = useRef(false);
  const lastPtr = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0.0042, y: 0 });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    const tick = () => {
      if (!dragging.current) {
        setYaw((y) => y + vel.current.x);
        // Gently decay drag boost back to calm base orbit speed
        vel.current.x += (0.0038 - vel.current.x) * 0.03;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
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
    setYaw((y) => y + dx * 0.009);
    setPitch((p) => Math.max(0.18, Math.min(0.95, p + dy * 0.006)));
    vel.current.x = Math.max(-0.04, Math.min(0.04, dx * 0.002));
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  const projectNode = (node: OrbitNode) => {
    const radiusX = node.ring === 2 ? 156 : 94;
    const radiusZ = node.ring === 2 ? 128 : 78;
    const rad = (node.angleDeg * Math.PI) / 180 + yaw * (node.ring === 2 ? 1 : -1.25);

    const x3 = Math.cos(rad) * radiusX;
    const z3 = Math.sin(rad) * radiusZ;
    const y3 = Math.sin(rad * 1.1) * (node.ring === 2 ? 18 : -10);

    // Tilt by pitch around X axis
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const yRot = y3 * cosP - z3 * sinP;
    const zRot = y3 * sinP + z3 * cosP;

    const perspective = 520;
    const scale = perspective / (perspective + zRot);

    return {
      x: x3 * scale,
      y: yRot * scale,
      z: zRot,
      scale,
    };
  };

  const activeNode =
    PROFILE.orbitNodes.find((n) => n.id === activeId) ?? PROFILE.orbitNodes[0];

  const projected = PROFILE.orbitNodes
    .map((node) => ({ node, ...projectNode(node) }))
    .sort((a, b) => b.z - a.z);

  return (
    <div className="flex flex-col items-center">
      {/* Draggable 3D Orbital Stage */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative flex h-[280px] w-full max-w-[390px] touch-none select-none items-center justify-center sm:h-[310px]"
        aria-label="Interactive 3D tech orbit"
      >
        {/* Tilted Concentric Glass Rings */}
        <svg
          viewBox="0 0 380 280"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <g transform="translate(190 140)">
            {/* Outer ellipse */}
            <ellipse
              cx="0"
              cy="0"
              rx="156"
              ry={Math.max(42, 128 * Math.sin(pitch) + 20)}
              fill="none"
              stroke="rgba(255,250,245,0.28)"
              strokeWidth="1"
            />
            {/* Inner ellipse */}
            <ellipse
              cx="0"
              cy="0"
              rx="94"
              ry={Math.max(28, 78 * Math.sin(pitch) + 12)}
              fill="none"
              stroke="rgba(255,250,245,0.34)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            {/* Cross orbital guide */}
            <ellipse
              cx="0"
              cy="0"
              rx="132"
              ry={Math.max(30, 82 * Math.sin(pitch))}
              transform="rotate(-22)"
              fill="none"
              stroke="rgba(255,250,245,0.16)"
              strokeWidth="0.9"
            />
          </g>
        </svg>

        {/* Center Core Beacon */}
        <div className="pointer-events-none relative flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-white/18 shadow-[0_0_40px_rgba(255,250,245,0.4)] backdrop-blur-md">
          <span className="animate-pulse-ring absolute inset-0 rounded-full border border-white/60" />
          <span className="font-mono text-[9px] font-semibold tracking-wider text-white">
            CORE
          </span>
        </div>

        {/* Orbiting Clickable Nodes */}
        {projected.map(({ node, x, y, scale, z }) => {
          const isActive = node.id === activeId;
          const opacity = Math.max(0.55, Math.min(1, 0.85 - z / 380));
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              style={{
                transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(
                  scale * (isActive ? 1.14 : 1)
                ).toFixed(3)})`,
                opacity: isActive ? 1 : opacity,
                zIndex: isActive ? 40 : Math.round(20 - z / 10),
              }}
              className={`absolute flex items-center justify-center rounded-full border px-3 py-1.5 font-mono text-[10px] font-semibold tracking-[0.1em] transition-colors duration-200 cursor-pointer ${
                isActive
                  ? "border-white bg-[#FFFAF5] text-[#C8330E] shadow-[0_0_28px_rgba(255,250,245,0.75)]"
                  : "border-white/45 bg-white/18 text-white backdrop-blur-md hover:border-white hover:bg-white/30"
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
          className="mt-1 inline-flex max-w-xs items-center gap-2 rounded-full border border-white/30 bg-[#1D0902]/25 px-4 py-1.5 text-center backdrop-blur-md"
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
