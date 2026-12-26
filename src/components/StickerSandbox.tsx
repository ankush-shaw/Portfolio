"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { RotateCcw, Sparkles, Wind } from "lucide-react";
import {
  StickerBattery3D,
  StickerBug3D,
  StickerCamera3D,
  StickerCodeTag3D,
  StickerCoffee3D,
  StickerCrown3D,
  StickerCursor3D,
  StickerGamepad3D,
  StickerGlobe3D,
  StickerHeadphones3D,
  StickerHeart3D,
  StickerLightning3D,
  StickerMicrochip3D,
  StickerPlanet3D,
  StickerRetroPC3D,
  StickerRocket3D,
  StickerSparkle3D,
  StickerStar3D,
  StickerTerminal3D,
} from "./KineticStickers";

interface SandboxItemDef {
  id: string;
  kind: "sticker" | "chip";
  visual?: string; // allows duplicate sticker pops on desktop
  label: string;
  radius: number;
  width: number;
  height: number;
  chipTone?: "acc" | "ink" | "paper";
  desktopOnly?: boolean;
  initXRatio: number;
  initYRatio: number;
  initAngle: number;
}

// 12 core items show on mobile (<640px) so phone view stays spacious;
// all 32 items show on desktop (>=640px) for a rich interactive sticker pit!
const SANDBOX_ITEMS: SandboxItemDef[] = [
  // Core 12 (visible on BOTH mobile & desktop)
  { id: "pc", kind: "sticker", label: "Retro PC", radius: 32, width: 64, height: 64, initXRatio: 0.14, initYRatio: 0.34, initAngle: -8 },
  { id: "react", kind: "chip", label: "REACT", radius: 28, width: 84, height: 34, chipTone: "acc", initXRatio: 0.24, initYRatio: 0.72, initAngle: 5 },
  { id: "cursor", kind: "sticker", label: "Cursor", radius: 26, width: 52, height: 62, initXRatio: 0.34, initYRatio: 0.24, initAngle: 12 },
  { id: "coffee", kind: "sticker", label: "Coffee", radius: 26, width: 52, height: 58, initXRatio: 0.44, initYRatio: 0.7, initAngle: -7 },
  { id: "ts", kind: "chip", label: "TYPESCRIPT", radius: 32, width: 104, height: 34, chipTone: "ink", initXRatio: 0.56, initYRatio: 0.3, initAngle: -6 },
  { id: "rocket", kind: "sticker", label: "Rocket", radius: 28, width: 56, height: 64, initXRatio: 0.66, initYRatio: 0.68, initAngle: 14 },
  { id: "next", kind: "chip", label: "NEXT.JS", radius: 28, width: 88, height: 34, chipTone: "paper", initXRatio: 0.76, initYRatio: 0.28, initAngle: 7 },
  { id: "gamepad", kind: "sticker", label: "Gamepad", radius: 30, width: 66, height: 48, initXRatio: 0.84, initYRatio: 0.62, initAngle: -9 },
  { id: "web3", kind: "chip", label: "WEB3", radius: 26, width: 76, height: 34, chipTone: "acc", initXRatio: 0.2, initYRatio: 0.54, initAngle: -11 },
  { id: "star", kind: "sticker", label: "Starburst", radius: 26, width: 54, height: 54, initXRatio: 0.48, initYRatio: 0.18, initAngle: 18 },
  { id: "heart", kind: "sticker", label: "Heart", radius: 24, width: 48, height: 44, initXRatio: 0.72, initYRatio: 0.48, initAngle: 12 },
  { id: "iot", kind: "chip", label: "ESP32 / IOT", radius: 32, width: 102, height: 34, chipTone: "ink", initXRatio: 0.82, initYRatio: 0.8, initAngle: -4 },

  // +20 Desktop-only bonus stickers & stack chips (>=640px)
  { id: "bolt", kind: "sticker", label: "Lightning", radius: 25, width: 48, height: 58, desktopOnly: true, initXRatio: 0.55, initYRatio: 0.22, initAngle: -10 },
  { id: "chip", kind: "sticker", label: "Microchip", radius: 29, width: 60, height: 60, desktopOnly: true, initXRatio: 0.89, initYRatio: 0.34, initAngle: 9 },
  { id: "codetag", kind: "sticker", label: "Code Tag", radius: 28, width: 66, height: 44, desktopOnly: true, initXRatio: 0.1, initYRatio: 0.52, initAngle: 6 },
  { id: "headphones", kind: "sticker", label: "Headphones", radius: 28, width: 56, height: 54, desktopOnly: true, initXRatio: 0.5, initYRatio: 0.48, initAngle: -6 },
  { id: "sparkle", kind: "sticker", label: "Sparkle", radius: 24, width: 46, height: 46, desktopOnly: true, initXRatio: 0.3, initYRatio: 0.46, initAngle: 16 },
  { id: "bug", kind: "sticker", label: "Pixel Bug", radius: 26, width: 56, height: 46, desktopOnly: true, initXRatio: 0.92, initYRatio: 0.54, initAngle: -5 },
  { id: "terminal", kind: "sticker", label: "Terminal", radius: 28, width: 62, height: 50, desktopOnly: true, initXRatio: 0.62, initYRatio: 0.46, initAngle: -8 },
  { id: "crown", kind: "sticker", label: "Crown", radius: 28, width: 62, height: 48, desktopOnly: true, initXRatio: 0.36, initYRatio: 0.82, initAngle: -10 },
  { id: "planet", kind: "sticker", label: "Planet", radius: 28, width: 68, height: 52, desktopOnly: true, initXRatio: 0.83, initYRatio: 0.16, initAngle: -12 },
  { id: "camera", kind: "sticker", label: "Camera", radius: 27, width: 60, height: 48, desktopOnly: true, initXRatio: 0.58, initYRatio: 0.82, initAngle: 9 },
  { id: "globe", kind: "sticker", label: "Globe", radius: 26, width: 52, height: 52, desktopOnly: true, initXRatio: 0.93, initYRatio: 0.78, initAngle: -6 },
  { id: "battery", kind: "sticker", label: "Battery", radius: 27, width: 64, height: 40, desktopOnly: true, initXRatio: 0.08, initYRatio: 0.82, initAngle: 7 },
  { id: "python", kind: "chip", label: "PYTHON", radius: 28, width: 88, height: 34, chipTone: "paper", desktopOnly: true, initXRatio: 0.16, initYRatio: 0.18, initAngle: 8 },
  { id: "tailwind", kind: "chip", label: "TAILWIND", radius: 31, width: 98, height: 34, chipTone: "acc", desktopOnly: true, initXRatio: 0.38, initYRatio: 0.62, initAngle: -9 },
  { id: "css", kind: "chip", label: "CSS", radius: 24, width: 66, height: 34, chipTone: "ink", desktopOnly: true, initXRatio: 0.68, initYRatio: 0.18, initAngle: 11 },
  { id: "vite", kind: "chip", label: "VITE", radius: 25, width: 70, height: 34, chipTone: "acc", desktopOnly: true, initXRatio: 0.45, initYRatio: 0.84, initAngle: 6 },
  { id: "git", kind: "chip", label: "GIT", radius: 24, width: 62, height: 34, chipTone: "paper", desktopOnly: true, initXRatio: 0.87, initYRatio: 0.44, initAngle: -10 },
  { id: "star-2", kind: "sticker", visual: "star", label: "Starburst", radius: 22, width: 46, height: 46, desktopOnly: true, initXRatio: 0.06, initYRatio: 0.2, initAngle: -16 },
  { id: "sparkle-2", kind: "sticker", visual: "sparkle", label: "Sparkle", radius: 20, width: 40, height: 40, desktopOnly: true, initXRatio: 0.94, initYRatio: 0.2, initAngle: 20 },
  { id: "heart-2", kind: "sticker", visual: "heart", label: "Heart", radius: 22, width: 44, height: 40, desktopOnly: true, initXRatio: 0.26, initYRatio: 0.84, initAngle: -14 },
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
  const gravityOnRef = useRef(false);
  const dragMetaRef = useRef<{
    index: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
  } | null>(null);

  const [isMobileView, setIsMobileView] = useState(false);
  const [gravityOn, setGravityOn] = useState(false);

  const activeItems = isMobileView
    ? SANDBOX_ITEMS.filter((item) => !item.desktopOnly)
    : SANDBOX_ITEMS;
  const itemsRef = useRef<SandboxItemDef[]>(activeItems);
  itemsRef.current = activeItems;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobileView(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const paintBody = (i: number) => {
    const el = elRefs.current[i];
    const b = bodiesRef.current[i];
    const def = itemsRef.current[i];
    if (!el || !b || !def) return;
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
      const defs = itemsRef.current;
      const grav = gravityOnRef.current ? 0.42 : 0;
      const damping = gravityOnRef.current ? 0.992 : 0.995;
      const restitution = 0.64;

      let totalEnergy = 0;

      // 1. Integrate velocities & wall bounce
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const def = defs[i];
        if (!def) continue;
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
          const minDist = ((defs[i]?.radius ?? 26) + (defs[j]?.radius ?? 26)) * 0.88;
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

      if (bodiesRef.current.length !== itemsRef.current.length) {
        bodiesRef.current = itemsRef.current.map((def) => ({
          x: def.initXRatio * w,
          y: def.initYRatio * h,
          vx: (Math.random() - 0.5) * 2.2,
          vy: (Math.random() - 0.5) * 1.8,
          angle: def.initAngle,
          vAngle: (Math.random() - 0.5) * 0.65,
          dragging: false,
        }));
      } else {
        bodiesRef.current.forEach((b, i) => {
          const def = itemsRef.current[i];
          if (!def) return;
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
  }, [isMobileView]);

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
      } else {
        // Small hop so re-enabling Gravity feels immediate & tactile
        bodiesRef.current.forEach((b) => {
          b.vy = Math.min(b.vy, -2.5);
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
    const def = itemsRef.current[index];
    if (!b || !def) return;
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
      switch (item.visual ?? item.id) {
        case "pc":
          return <StickerRetroPC3D className="h-full w-full pointer-events-none" />;
        case "cursor":
          return <StickerCursor3D className="h-full w-full pointer-events-none" />;
        case "bolt":
          return <StickerLightning3D className="h-full w-full pointer-events-none" />;
        case "coffee":
          return <StickerCoffee3D className="h-full w-full pointer-events-none" />;
        case "rocket":
          return <StickerRocket3D className="h-full w-full pointer-events-none" />;
        case "gamepad":
          return <StickerGamepad3D className="h-full w-full pointer-events-none" />;
        case "codetag":
          return <StickerCodeTag3D className="h-full w-full pointer-events-none" />;
        case "headphones":
          return <StickerHeadphones3D className="h-full w-full pointer-events-none" />;
        case "sparkle":
          return <StickerSparkle3D className="h-full w-full pointer-events-none" />;
        case "bug":
          return <StickerBug3D className="h-full w-full pointer-events-none" />;
        case "star":
          return <StickerStar3D className="h-full w-full pointer-events-none" />;
        case "terminal":
          return <StickerTerminal3D className="h-full w-full pointer-events-none" />;
        case "crown":
          return <StickerCrown3D className="h-full w-full pointer-events-none" />;
        case "heart":
          return <StickerHeart3D className="h-full w-full pointer-events-none" />;
        case "planet":
          return <StickerPlanet3D className="h-full w-full pointer-events-none" />;
        case "camera":
          return <StickerCamera3D className="h-full w-full pointer-events-none" />;
        case "globe":
          return <StickerGlobe3D className="h-full w-full pointer-events-none" />;
        case "battery":
          return <StickerBattery3D className="h-full w-full pointer-events-none" />;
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
                  : "border-acc bg-acc text-acc-fg hover:bg-acc-soft"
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
          className="dot-matrix-light relative mt-7 h-[380px] w-full overflow-hidden rounded-[26px] border border-ink/14 bg-paper-2 shadow-[inset_0_2px_20px_-10px_rgba(15,18,14,0.18)] sm:h-[440px]"
        >
          <p className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-mute/75">
            Grab any sticker or chip
          </p>

          {activeItems.map((item, i) => (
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
