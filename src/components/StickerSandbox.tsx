"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { RotateCcw, Sparkles, Wind } from "lucide-react";
import {
  StickerCursor3D,
  StickerLightning3D,
  StickerMicrochip3D,
  StickerRetroPC3D,
} from "./KineticStickers";

interface SandboxItemDef {
  id: string;
  kind: "sticker" | "chip";
  label: string;
  radius: number;
  width: number;
  height: number;
  chipTone?: "acc" | "ink" | "paper";
  initXRatio: number;
  initYRatio: number;
  initAngle: number;
}

const SANDBOX_ITEMS: SandboxItemDef[] = [
  { id: "pc", kind: "sticker", label: "Retro PC", radius: 42, width: 84, height: 84, initXRatio: 0.14, initYRatio: 0.38, initAngle: -8 },
  { id: "react", kind: "chip", label: "REACT", radius: 34, width: 98, height: 42, chipTone: "acc", initXRatio: 0.28, initYRatio: 0.62, initAngle: 5 },
  { id: "cursor", kind: "sticker", label: "Cursor", radius: 34, width: 66, height: 78, initXRatio: 0.39, initYRatio: 0.28, initAngle: 12 },
  { id: "ts", kind: "chip", label: "TYPESCRIPT", radius: 40, width: 124, height: 42, chipTone: "ink", initXRatio: 0.51, initYRatio: 0.58, initAngle: -6 },
  { id: "bolt", kind: "sticker", label: "Lightning", radius: 34, width: 62, height: 76, initXRatio: 0.63, initYRatio: 0.3, initAngle: -10 },
  { id: "next", kind: "chip", label: "NEXT.JS", radius: 36, width: 106, height: 42, chipTone: "paper", initXRatio: 0.72, initYRatio: 0.62, initAngle: 7 },
  { id: "web3", kind: "chip", label: "WEB3", radius: 32, width: 88, height: 42, chipTone: "acc", initXRatio: 0.81, initYRatio: 0.28, initAngle: -11 },
  { id: "chip", kind: "sticker", label: "Microchip", radius: 38, width: 78, height: 78, initXRatio: 0.88, initYRatio: 0.54, initAngle: 9 },
  { id: "iot", kind: "chip", label: "ESP32 / IOT", radius: 40, width: 124, height: 42, chipTone: "ink", initXRatio: 0.2, initYRatio: 0.22, initAngle: -4 },
];

interface BodyState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  dragging: boolean;
}

/**
 * Interactive Draggable / Flickable Sticker & Stack-Chip Playground
 * Pure spring/bounce 2D physics mutated directly via DOM refs (0 React re-renders/frame).
 * Automatically sleeps when settled or scrolled offscreen via IntersectionObserver.
 */
export function StickerSandbox() {
  const arenaRef = useRef<HTMLDivElement>(null);
  const elRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bodiesRef = useRef<BodyState[]>([]);
  const boundsRef = useRef({ w: 1200, h: 320 });
  const visibleRef = useRef(false);
  const rafRef = useRef<number>(0);
  const runningRef = useRef(false);
  const gravityOnRef = useRef(true);
  const dragMetaRef = useRef<{
    index: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
  } | null>(null);

  const [gravityOn, setGravityOn] = useState(true);

  const paintBody = (i: number) => {
    const el = elRefs.current[i];
    const b = bodiesRef.current[i];
    const def = SANDBOX_ITEMS[i];
    if (!el || !b) return;
    el.style.transform = `translate3d(${(b.x - def.width / 2).toFixed(1)}px, ${(
      b.y - def.height / 2
    ).toFixed(1)}px, 0) rotate(${b.angle.toFixed(1)}deg)${
      b.dragging ? " scale(1.08)" : ""
    }`;
  };

  const kickLoop = () => {
    if (runningRef.current || !visibleRef.current) return;
    runningRef.current = true;
    const step = () => {
      if (!visibleRef.current) {
        runningRef.current = false;
        return;
      }

      const { w, h } = boundsRef.current;
      const bodies = bodiesRef.current;
      const grav = gravityOnRef.current ? 0.42 : 0;
      const damping = gravityOnRef.current ? 0.992 : 0.995;
      const restitution = 0.64;

      let totalEnergy = 0;

      // 1. Integrate velocities & wall bounce
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const def = SANDBOX_ITEMS[i];
        if (b.dragging) {
          totalEnergy += 10;
          paintBody(i);
          continue;
        }

        b.vy += grav;
        b.vx *= damping;
        b.vy *= damping;
        b.vAngle *= 0.97;

        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;

        const padX = Math.min(def.width * 0.48, w * 0.42);
        const padY = Math.min(def.height * 0.5, h * 0.42);

        if (b.x < padX) {
          b.x = padX;
          b.vx = Math.abs(b.vx) * restitution;
          b.vAngle += b.vy * 0.08;
        } else if (b.x > w - padX) {
          b.x = w - padX;
          b.vx = -Math.abs(b.vx) * restitution;
          b.vAngle -= b.vy * 0.08;
        }

        if (b.y < padY) {
          b.y = padY;
          b.vy = Math.abs(b.vy) * restitution;
          b.vAngle -= b.vx * 0.08;
        } else if (b.y > h - padY) {
          b.y = h - padY;
          if (Math.abs(b.vy) < 1.1 && gravityOnRef.current) {
            b.vy = 0;
            b.vx *= 0.92;
            b.vAngle *= 0.85;
          } else {
            b.vy = -Math.abs(b.vy) * restitution;
            b.vAngle += b.vx * 0.09;
          }
        }

        totalEnergy += Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.vAngle);
      }

      // 2. Soft body-to-body circle collision bounce
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;
          const minDist = (SANDBOX_ITEMS[i].radius + SANDBOX_ITEMS[j].radius) * 0.88;
          if (distSq > 0.01 && distSq < minDist * minDist) {
            const dist = Math.sqrt(distSq);
            const nx = dx / dist;
            const ny = dy / dist;
            const overlap = (minDist - dist) * 0.5;

            if (!a.dragging) {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
            }
            if (!b.dragging) {
              b.x += nx * overlap;
              b.y += ny * overlap;
            }

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;
            if (velAlongNormal < 0) {
              const impulse = -(1 + 0.55) * velAlongNormal * 0.5;
              if (!a.dragging) {
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                a.vAngle -= nx * impulse * 0.2;
              }
              if (!b.dragging) {
                b.vx += impulse * nx;
                b.vy += impulse * ny;
                b.vAngle += nx * impulse * 0.2;
              }
              totalEnergy += Math.abs(impulse) * 2;
            }
          }
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        paintBody(i);
      }

      if (totalEnergy > 0.22 || dragMetaRef.current) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        runningRef.current = false;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const initBodies = () => {
      const rect = arena.getBoundingClientRect();
      const w = Math.max(rect.width, 280);
      const h = Math.max(rect.height, 260);
      boundsRef.current = { w, h };

      if (bodiesRef.current.length === 0) {
        bodiesRef.current = SANDBOX_ITEMS.map((def) => ({
          x: def.initXRatio * w,
          y: def.initYRatio * h,
          vx: (Math.random() - 0.5) * 1.4,
          vy: 0,
          angle: def.initAngle,
          vAngle: (Math.random() - 0.5) * 0.4,
          dragging: false,
        }));
      } else {
        bodiesRef.current.forEach((b, i) => {
          const def = SANDBOX_ITEMS[i];
          const padX = Math.min(def.width * 0.5, w * 0.4);
          const padY = Math.min(def.height * 0.5, h * 0.4);
          b.x = Math.min(Math.max(b.x, padX), w - padX);
          b.y = Math.min(Math.max(b.y, padY), h - padY);
        });
      }
      bodiesRef.current.forEach((_, i) => paintBody(i));
    };

    initBodies();

    const ro = new ResizeObserver(initBodies);
    ro.observe(arena);

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? false;
        if (visibleRef.current) kickLoop();
        else if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          runningRef.current = false;
        }
      },
      { threshold: 0.08 }
    );
    io.observe(arena);

    return () => {
      ro.disconnect();
      io.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tossAll = () => {
    bodiesRef.current.forEach((b) => {
      b.vx = (Math.random() - 0.5) * 18;
      b.vy = -(10 + Math.random() * 11);
      b.vAngle = (Math.random() - 0.5) * 10;
    });
    kickLoop();
  };

  const toggleGravity = () => {
    setGravityOn((prev) => {
      const next = !prev;
      gravityOnRef.current = next;
      if (!next) {
        // Gentle float impulse in Zero-G
        bodiesRef.current.forEach((b) => {
          b.vx += (Math.random() - 0.5) * 5;
          b.vy -= 2.5 + Math.random() * 3;
          b.vAngle += (Math.random() - 0.5) * 2;
        });
      }
      kickLoop();
      return next;
    });
  };

  const onPointerDown = (
    e: ReactPointerEvent<HTMLDivElement>,
    index: number
  ) => {
    const arena = arenaRef.current;
    const b = bodiesRef.current[index];
    if (!arena || !b) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    b.dragging = true;
    b.vx = 0;
    b.vy = 0;
    b.vAngle = 0;
    dragMetaRef.current = {
      index,
      offsetX: b.x - px,
      offsetY: b.y - py,
      lastX: px,
      lastY: py,
      lastT: performance.now(),
    };
    kickLoop();
  };

  const onPointerMove = (
    e: ReactPointerEvent<HTMLDivElement>,
    index: number
  ) => {
    const meta = dragMetaRef.current;
    const arena = arenaRef.current;
    if (!meta || meta.index !== index || !arena) return;
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(now - meta.lastT, 8);

    const b = bodiesRef.current[index];
    const def = SANDBOX_ITEMS[index];
    const { w, h } = boundsRef.current;
    const padX = Math.min(def.width * 0.45, w * 0.4);
    const padY = Math.min(def.height * 0.45, h * 0.4);

    b.x = Math.min(Math.max(px + meta.offsetX, padX), w - padX);
    b.y = Math.min(Math.max(py + meta.offsetY, padY), h - padY);
    b.vx = Math.max(Math.min(((px - meta.lastX) / dt) * 16, 26), -26);
    b.vy = Math.max(Math.min(((py - meta.lastY) / dt) * 16, 26), -26);
    b.vAngle = b.vx * 0.25;

    meta.lastX = px;
    meta.lastY = py;
    meta.lastT = now;
    paintBody(index);
  };

  const onPointerUp = (
    e: ReactPointerEvent<HTMLDivElement>,
    index: number
  ) => {
    const meta = dragMetaRef.current;
    if (!meta || meta.index !== index) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    bodiesRef.current[index].dragging = false;
    dragMetaRef.current = null;
    kickLoop();
  };

  const renderVisual = (item: SandboxItemDef) => {
    if (item.kind === "sticker") {
      switch (item.id) {
        case "pc":
          return <StickerRetroPC3D className="h-full w-full pointer-events-none" />;
        case "cursor":
          return <StickerCursor3D className="h-full w-full pointer-events-none" />;
        case "bolt":
          return <StickerLightning3D className="h-full w-full pointer-events-none" />;
        default:
          return <StickerMicrochip3D className="h-full w-full pointer-events-none" />;
      }
    }

    const toneCls =
      item.chipTone === "acc"
        ? "bg-acc text-acc-fg border-ink shadow-[0_6px_0_0_var(--ink)]"
        : item.chipTone === "ink"
        ? "bg-ink text-paper border-ink shadow-[0_6px_0_0_color-mix(in_srgb,var(--acc)_90%,black)]"
        : "bg-paper text-ink border-ink shadow-[0_6px_0_0_var(--ink)]";

    return (
      <div
        className={`flex h-full w-full items-center justify-center rounded-full border-2 font-mono text-[11px] font-bold tracking-[0.1em] ${toneCls}`}
      >
        {item.label}
      </div>
    );
  };

  return (
    <section
      aria-label="Interactive sticker sandbox"
      className="border-t border-ink/10 bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-acc-text">
              <Sparkles className="h-3.5 w-3.5" /> Interactive Break
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
              Drag, flick &amp;{" "}
              <span className="font-serif italic font-light text-acc-text">
                toss around.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleGravity}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${
                gravityOn
                  ? "border-ink/15 bg-white text-ink hover:border-acc-text"
                  : "border-acc bg-acc text-acc-fg"
              }`}
            >
              <Wind className="h-3.5 w-3.5" />
              {gravityOn ? "Gravity: On" : "Zero-G"}
            </button>
            <button
              type="button"
              onClick={tossAll}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-paper transition hover:bg-acc hover:text-acc-fg cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Toss all
            </button>
          </div>
        </div>

        <div
          ref={arenaRef}
          className="dot-matrix-light relative mt-7 h-[300px] w-full overflow-hidden rounded-[26px] border border-ink/14 bg-paper-2 shadow-[inset_0_2px_20px_-10px_rgba(15,18,14,0.18)] sm:h-[340px]"
        >
          <p className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-mute/75">
            Grab any sticker or chip
          </p>

          {SANDBOX_ITEMS.map((item, i) => (
            <div
              key={item.id}
              ref={(node) => {
                elRefs.current[i] = node;
              }}
              onPointerDown={(e) => onPointerDown(e, i)}
              onPointerMove={(e) => onPointerMove(e, i)}
              onPointerUp={(e) => onPointerUp(e, i)}
              onPointerCancel={(e) => onPointerUp(e, i)}
              style={{
                width: item.width,
                height: item.height,
                touchAction: "none",
              }}
              role="img"
              aria-label={item.label}
              className="absolute left-0 top-0 select-none will-change-transform cursor-grab active:cursor-grabbing"
            >
              {renderVisual(item)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
