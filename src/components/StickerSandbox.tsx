"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Magnet, RotateCcw, Sparkles, Wind } from "lucide-react";
import {
  StickerCodeTag3D,
  StickerCoffee3D,
  StickerCursor3D,
  StickerGamepad3D,
  StickerHeadphones3D,
  StickerLightning3D,
  StickerMicrochip3D,
  StickerRetroPC3D,
  StickerRocket3D,
  StickerTerminal3D,
} from "./KineticStickers";

interface SandboxItemDef {
  id: string;
  kind?: "chip" | "sticker";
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

// Tech-stack pit + curated 3D stickers:
// Mobile (<640px): 10 core chips + 3 stickers (13 items)
// Desktop (>=640px): 25 stack chips + 10 stickers (35 items)
const SANDBOX_ITEMS: SandboxItemDef[] = [
  // Core 10 (mobile & desktop)
  { id: "react", label: "REACT.JS", radius: 30, width: 100, height: 38, chipTone: "acc", initXRatio: 0.14, initYRatio: 0.24, initAngle: -6 },
  { id: "js", label: "JAVASCRIPT", radius: 32, width: 112, height: 38, chipTone: "ink", initXRatio: 0.34, initYRatio: 0.68, initAngle: 5 },
  { id: "ts", label: "TYPESCRIPT", radius: 32, width: 112, height: 38, chipTone: "paper", initXRatio: 0.56, initYRatio: 0.28, initAngle: -8 },
  { id: "html5", label: "HTML5", radius: 26, width: 82, height: 38, chipTone: "acc", initXRatio: 0.78, initYRatio: 0.66, initAngle: 9 },
  { id: "css3", label: "CSS3", radius: 25, width: 76, height: 38, chipTone: "ink", initXRatio: 0.22, initYRatio: 0.5, initAngle: -5 },
  { id: "tailwind", label: "TAILWIND CSS", radius: 34, width: 126, height: 38, chipTone: "paper", initXRatio: 0.44, initYRatio: 0.46, initAngle: 4 },
  { id: "node", label: "NODE.JS", radius: 28, width: 92, height: 38, chipTone: "acc", initXRatio: 0.68, initYRatio: 0.44, initAngle: -7 },
  { id: "express", label: "EXPRESS.JS", radius: 31, width: 110, height: 38, chipTone: "ink", initXRatio: 0.84, initYRatio: 0.26, initAngle: 6 },
  { id: "python", label: "PYTHON", radius: 28, width: 90, height: 38, chipTone: "paper", initXRatio: 0.18, initYRatio: 0.78, initAngle: 7 },
  { id: "git", label: "GIT", radius: 24, width: 68, height: 38, chipTone: "acc", initXRatio: 0.62, initYRatio: 0.78, initAngle: -9 },

  // +15 Desktop-only tech chips (>=640px)
  { id: "rest", label: "REST API", radius: 28, width: 96, height: 38, chipTone: "ink", desktopOnly: true, initXRatio: 0.26, initYRatio: 0.18, initAngle: -4 },
  { id: "c", label: "C", radius: 22, width: 52, height: 38, chipTone: "paper", desktopOnly: true, initXRatio: 0.39, initYRatio: 0.16, initAngle: 10 },
  { id: "cpp", label: "C++", radius: 24, width: 64, height: 38, chipTone: "acc", desktopOnly: true, initXRatio: 0.49, initYRatio: 0.82, initAngle: -6 },
  { id: "stellar", label: "STELLAR", radius: 28, width: 94, height: 38, chipTone: "ink", desktopOnly: true, initXRatio: 0.72, initYRatio: 0.16, initAngle: 8 },
  { id: "soroban", label: "SOROBAN", radius: 29, width: 98, height: 38, chipTone: "paper", desktopOnly: true, initXRatio: 0.88, initYRatio: 0.5, initAngle: -5 },
  { id: "contracts", label: "SMART CONTRACTS", radius: 38, width: 150, height: 38, chipTone: "acc", desktopOnly: true, initXRatio: 0.31, initYRatio: 0.84, initAngle: 3 },
  { id: "esp32", label: "ESP32", radius: 26, width: 80, height: 38, chipTone: "ink", desktopOnly: true, initXRatio: 0.1, initYRatio: 0.62, initAngle: -10 },
  { id: "arduino", label: "ARDUINO", radius: 28, width: 96, height: 38, chipTone: "paper", desktopOnly: true, initXRatio: 0.55, initYRatio: 0.64, initAngle: 6 },
  { id: "wifi", label: "WI-FI", radius: 25, width: 76, height: 38, chipTone: "acc", desktopOnly: true, initXRatio: 0.76, initYRatio: 0.82, initAngle: -8 },
  { id: "github", label: "GITHUB", radius: 27, width: 86, height: 38, chipTone: "ink", desktopOnly: true, initXRatio: 0.1, initYRatio: 0.4, initAngle: 7 },
  { id: "vscode", label: "VS CODE", radius: 28, width: 92, height: 38, chipTone: "paper", desktopOnly: true, initXRatio: 0.35, initYRatio: 0.34, initAngle: -7 },
  { id: "vercel", label: "VERCEL", radius: 27, width: 86, height: 38, chipTone: "acc", desktopOnly: true, initXRatio: 0.6, initYRatio: 0.16, initAngle: 9 },
  { id: "cloudflare", label: "CLOUDFLARE", radius: 33, width: 118, height: 38, chipTone: "ink", desktopOnly: true, initXRatio: 0.9, initYRatio: 0.78, initAngle: -4 },
  { id: "figma", label: "FIGMA", radius: 26, width: 80, height: 38, chipTone: "paper", desktopOnly: true, initXRatio: 0.84, initYRatio: 0.38, initAngle: 6 },
  { id: "postman", label: "POSTMAN", radius: 29, width: 98, height: 38, chipTone: "acc", desktopOnly: true, initXRatio: 0.48, initYRatio: 0.3, initAngle: -6 },

  // +3 Curated 3D Stickers (mobile & desktop)
  { id: "pc", kind: "sticker", label: "Retro PC", radius: 30, width: 62, height: 62, initXRatio: 0.12, initYRatio: 0.14, initAngle: -8 },
  { id: "rocket", kind: "sticker", label: "Rocket", radius: 27, width: 54, height: 62, initXRatio: 0.86, initYRatio: 0.82, initAngle: 12 },
  { id: "coffee", kind: "sticker", label: "Coffee", radius: 25, width: 50, height: 56, initXRatio: 0.48, initYRatio: 0.72, initAngle: -7 },

  // +7 More 3D Stickers (desktop-only >=640px -> 10 stickers total on desktop!)
  { id: "cursor", kind: "sticker", label: "Cursor", radius: 26, width: 52, height: 62, desktopOnly: true, initXRatio: 0.2, initYRatio: 0.44, initAngle: 10 },
  { id: "bolt", kind: "sticker", label: "Lightning", radius: 24, width: 48, height: 56, desktopOnly: true, initXRatio: 0.74, initYRatio: 0.56, initAngle: -10 },
  { id: "codetag", kind: "sticker", label: "Code Tag", radius: 28, width: 66, height: 44, desktopOnly: true, initXRatio: 0.29, initYRatio: 0.56, initAngle: 6 },
  { id: "gamepad", kind: "sticker", label: "Gamepad", radius: 29, width: 64, height: 46, desktopOnly: true, initXRatio: 0.66, initYRatio: 0.28, initAngle: -8 },
  { id: "headphones", kind: "sticker", label: "Headphones", radius: 27, width: 56, height: 54, desktopOnly: true, initXRatio: 0.58, initYRatio: 0.48, initAngle: 8 },
  { id: "chip", kind: "sticker", label: "Microchip", radius: 28, width: 58, height: 58, desktopOnly: true, initXRatio: 0.92, initYRatio: 0.22, initAngle: -6 },
  { id: "terminal", kind: "sticker", label: "Terminal", radius: 27, width: 60, height: 48, desktopOnly: true, initXRatio: 0.08, initYRatio: 0.78, initAngle: 9 },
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

type MagnetMode = "attract" | "repel" | "off";

/**
 * Interactive Draggable / Flickable Sticker & Stack-Chip Playground
 * Pure spring/bounce 2D physics mutated directly via DOM refs (0 React re-renders/frame).
 * Automatically sleeps when settled or scrolled offscreen via IntersectionObserver.
 */
export function StickerSandbox({ embedded = false }: { embedded?: boolean }) {
  const arenaRef = useRef<HTMLDivElement>(null);
  const elMapRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const bodiesMapRef = useRef<Map<string, BodyState>>(new Map());
  const boundsRef = useRef({ w: 1200, h: 480 });
  const visibleRef = useRef(false);
  const rafRef = useRef<number>(0);
  const runningRef = useRef(false);
  const gravityOnRef = useRef(false);
  const dragMetaRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
  } | null>(null);

  const [isMobileView, setIsMobileView] = useState(false);
  const isMobileRef = useRef(false);
  const [gravityOn, setGravityOn] = useState(false);
  const [magnetMode, setMagnetMode] = useState<MagnetMode>("attract");
  const magnetModeRef = useRef<MagnetMode>("attract");
  const magnetRingRef = useRef<HTMLDivElement>(null);
  const arenaPointerRef = useRef({ x: 0, y: 0, active: false });

  const activeItems = isMobileView
    ? SANDBOX_ITEMS.filter((item) => !item.desktopOnly)
    : SANDBOX_ITEMS;
  const itemsKey = activeItems.map((item) => item.id).join("|");
  const itemsRef = useRef<SandboxItemDef[]>(activeItems);
  itemsRef.current = activeItems;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => {
      isMobileRef.current = mq.matches;
      setIsMobileView(mq.matches);
      if (mq.matches) {
        arenaPointerRef.current.active = false;
        if (magnetRingRef.current) magnetRingRef.current.style.opacity = "0";
      }
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const ensureBody = (def: SandboxItemDef, w: number, h: number): BodyState => {
    const existing = bodiesMapRef.current.get(def.id);
    const padX = Math.min(def.width * 0.5, w * 0.4);
    const padY = Math.min(def.height * 0.5, h * 0.4);
    if (
      existing &&
      Number.isFinite(existing.x) &&
      Number.isFinite(existing.y) &&
      Number.isFinite(existing.vx) &&
      Number.isFinite(existing.vy) &&
      Number.isFinite(existing.angle) &&
      Number.isFinite(existing.vAngle)
    ) {
      existing.x = Math.min(Math.max(existing.x, padX), w - padX);
      existing.y = Math.min(Math.max(existing.y, padY), h - padY);
      return existing;
    }
    const created: BodyState = {
      x: Math.min(Math.max(def.initXRatio * w, padX), w - padX),
      y: Math.min(Math.max(def.initYRatio * h, padY), h - padY),
      vx: (Math.random() - 0.5) * 4.2,
      vy: (Math.random() - 0.5) * 3.4,
      angle: def.initAngle,
      vAngle: (Math.random() - 0.5) * 1.4,
      dragging: false,
    };
    bodiesMapRef.current.set(def.id, created);
    return created;
  };

  const paintBody = (def: SandboxItemDef, b?: BodyState) => {
    const el = elMapRef.current.get(def.id);
    const body = b ?? bodiesMapRef.current.get(def.id);
    if (!el || !body) return;
    el.style.transform = `translate3d(${(body.x - def.width / 2).toFixed(1)}px, ${(
      body.y - def.height / 2
    ).toFixed(1)}px, 0) rotate(${body.angle.toFixed(1)}deg)${
      body.dragging ? " scale(1.08)" : ""
    }`;
  };

  const syncBodies = () => {
    const arena = arenaRef.current;
    if (arena) {
      const rect = arena.getBoundingClientRect();
      boundsRef.current = {
        w: Math.max(rect.width, 280),
        h: Math.max(rect.height, 260),
      };
    }
    const { w, h } = boundsRef.current;
    const defs = itemsRef.current;
    const activeIds = new Set(defs.map((d) => d.id));
    for (const id of Array.from(bodiesMapRef.current.keys())) {
      if (!activeIds.has(id)) bodiesMapRef.current.delete(id);
    }
    for (const def of defs) {
      const b = ensureBody(def, w, h);
      paintBody(def, b);
    }
  };

  const lastIdleHopRef = useRef<number>(0);

  const kickLoop = () => {
    if (runningRef.current || !visibleRef.current) return;
    runningRef.current = true;
    const step = (now: number) => {
      if (!visibleRef.current) {
        runningRef.current = false;
        return;
      }

      const { w, h } = boundsRef.current;
      const defs = itemsRef.current;
      const bodies = defs.map((def) => ensureBody(def, w, h));
      const grav = gravityOnRef.current ? 0.42 : 0;
      const damping = gravityOnRef.current ? 0.992 : 0.9985;
      const restitution = gravityOnRef.current ? 0.72 : 0.98;
      const minWallKick = gravityOnRef.current ? 0 : 1.05;
      const ptr = arenaPointerRef.current;
      const mMode = magnetModeRef.current;
      const pointerInteracting =
        Boolean(dragMetaRef.current) ||
        (!isMobileRef.current && ptr.active && mMode !== "off");

      // Autonomous popcorn hop when Gravity is ON and mouse is not interacting
      if (
        gravityOnRef.current &&
        !pointerInteracting &&
        defs.length > 0 &&
        now - lastIdleHopRef.current > 460 + Math.random() * 320
      ) {
        lastIdleHopRef.current = now;
        const hopCount = defs.length > 16 ? 2 : 1;
        for (let k = 0; k < hopCount; k++) {
          const idx = Math.floor(Math.random() * defs.length);
          const target = bodies[idx];
          if (target && !target.dragging && Math.abs(target.vy) < 3.2) {
            target.vy = -(7.5 + Math.random() * 5.2);
            target.vx += (Math.random() - 0.5) * 5.5;
            target.vAngle += (Math.random() - 0.5) * 4.2;
          }
        }
      }

      // 1. Integrate velocities & wall bounce
      for (let i = 0; i < defs.length; i++) {
        const b = bodies[i];
        const def = defs[i];
        if (b.dragging) {
          paintBody(def, b);
          continue;
        }

        b.vy += grav;

        // Magnetic cursor field (desktop-only mouse attract / repel)
        if (!isMobileRef.current && ptr.active && mMode !== "off" && !dragMetaRef.current) {
          const mdx = ptr.x - b.x;
          const mdy = ptr.y - b.y;
          const mDist = Math.hypot(mdx, mdy);
          const radius = mMode === "attract" ? 230 : 195;
          if (mDist > 6 && mDist < radius) {
            const strength = 1 - mDist / radius;
            if (mMode === "attract") {
              // Gentle pull + subtle swirl so stickers cluster playfully instead of jittering
              const pull = strength * strength * 0.92 + 0.14 * strength;
              b.vx += (mdx / mDist) * pull - (mdy / mDist) * pull * 0.12;
              b.vy += (mdy / mDist) * pull + (mdx / mDist) * pull * 0.12;
              b.vAngle += (mdx / mDist) * 0.08 * strength;
            } else {
              // Snappy forcefield repel push
              const push = strength * 1.45;
              b.vx -= (mdx / mDist) * push;
              b.vy -= (mdy / mDist) * push;
              b.vAngle -= (mdx / mDist) * 0.35 * strength;
            }
          }
        }

        b.vx *= damping;
        b.vy *= damping;
        b.vAngle *= 0.985;

        // Keep stickers lively & evenly roaming across the arena in Zero-G when idle
        if (!gravityOnRef.current && !pointerInteracting) {
          const speed = Math.hypot(b.vx, b.vy);
          const minSpeed = 1.25;
          if (speed < 0.08) {
            const theta = Math.random() * Math.PI * 2;
            b.vx = Math.cos(theta) * minSpeed;
            b.vy = Math.sin(theta) * minSpeed;
            b.vAngle += (Math.random() - 0.5) * 0.6;
          } else if (speed < minSpeed) {
            const boost = 1 + (minSpeed - speed) * 0.08;
            b.vx *= boost;
            b.vy *= boost;
          }
          // Break pure vertical wall-sliding (ensure horizontal drift stays alive)
          if (Math.abs(b.vx) < 0.35) {
            const pushCenter = b.x < w * 0.5 ? 1 : -1;
            b.vx += pushCenter * 0.06;
          }
          if (Math.abs(b.vy) < 0.25) {
            const pushVert = b.y < h * 0.5 ? 1 : -1;
            b.vy += pushVert * 0.04;
          }
          if (Math.abs(b.vAngle) < 0.14) {
            b.vAngle += (b.vx >= 0 ? 1 : -1) * 0.012;
          }
        }

        // Clamp peak speed & spin so items never tunnel or whip wildly
        const maxSpeed = 18;
        const curSpeed = Math.hypot(b.vx, b.vy);
        if (curSpeed > maxSpeed) {
          const scale = maxSpeed / curSpeed;
          b.vx *= scale;
          b.vy *= scale;
        }
        b.vAngle = Math.max(-8, Math.min(8, b.vAngle));

        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;

        const padX = Math.min(def.width * 0.48, w * 0.42);
        const padY = Math.min(def.height * 0.5, h * 0.42);

        if (b.x < padX) {
          b.x = padX;
          b.vx = Math.max(Math.abs(b.vx) * restitution, pointerInteracting ? 0 : minWallKick);
          b.vAngle += b.vy * 0.06;
        } else if (b.x > w - padX) {
          b.x = w - padX;
          b.vx = -Math.max(Math.abs(b.vx) * restitution, pointerInteracting ? 0 : minWallKick);
          b.vAngle -= b.vy * 0.06;
        }

        if (b.y < padY) {
          b.y = padY;
          b.vy = Math.max(Math.abs(b.vy) * restitution, pointerInteracting ? 0 : minWallKick * 0.85);
          b.vAngle -= b.vx * 0.06;
        } else if (b.y > h - padY) {
          b.y = h - padY;
          if (Math.abs(b.vy) < 1.1 && gravityOnRef.current) {
            b.vy = 0;
            b.vx *= 0.92;
            b.vAngle *= 0.85;
          } else {
            b.vy = -Math.max(Math.abs(b.vy) * restitution, pointerInteracting ? 0 : minWallKick * 0.85);
            b.vAngle += b.vx * 0.06;
          }
        }
      }

      // 2. Soft body-to-body circle collision bounce
      for (let i = 0; i < defs.length; i++) {
        for (let j = i + 1; j < defs.length; j++) {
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
              const bounce = gravityOnRef.current ? 0.65 : 0.98;
              const impulse = -(1 + bounce) * velAlongNormal * 0.5;
              if (!a.dragging) {
                a.vx -= impulse * nx;
                a.vy -= impulse * ny;
                a.vAngle -= nx * impulse * 0.16;
              }
              if (!b.dragging) {
                b.vx += impulse * nx;
                b.vy += impulse * ny;
                b.vAngle += nx * impulse * 0.16;
              }
            }
          }
        }
      }

      // 3. Re-clamp after collisions so neighbors can never shove stickers into/past walls
      for (let i = 0; i < defs.length; i++) {
        const b = bodies[i];
        const def = defs[i];
        if (!b.dragging) {
          const padX = Math.min(def.width * 0.48, w * 0.42);
          const padY = Math.min(def.height * 0.5, h * 0.42);
          if (b.x < padX) {
            b.x = padX;
            if (!gravityOnRef.current && !pointerInteracting && b.vx < minWallKick * 0.6) b.vx = minWallKick;
          } else if (b.x > w - padX) {
            b.x = w - padX;
            if (!gravityOnRef.current && !pointerInteracting && b.vx > -minWallKick * 0.6) b.vx = -minWallKick;
          }
          if (b.y < padY) {
            b.y = padY;
            if (!gravityOnRef.current && !pointerInteracting && b.vy < minWallKick * 0.5) b.vy = minWallKick * 0.85;
          } else if (b.y > h - padY) {
            b.y = h - padY;
            if (!gravityOnRef.current && !pointerInteracting && b.vy > -minWallKick * 0.5) b.vy = -minWallKick * 0.85;
          }
        }
        paintBody(def, b);
      }

      // Keep running smoothly while visible (pauses automatically when scrolled offscreen)
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useLayoutEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    syncBodies();

    const ro = new ResizeObserver(syncBodies);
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
  }, [itemsKey]);

  const tossAll = () => {
    syncBodies();
    bodiesMapRef.current.forEach((b) => {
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
      syncBodies();
      if (!next) {
        // Gentle float impulse in Zero-G
        bodiesMapRef.current.forEach((b) => {
          b.vx += (Math.random() - 0.5) * 5;
          b.vy -= 2.5 + Math.random() * 3;
          b.vAngle += (Math.random() - 0.5) * 2;
        });
      } else {
        // Small hop so re-enabling Gravity feels immediate & tactile
        bodiesMapRef.current.forEach((b) => {
          b.vy = Math.min(b.vy, -2.5);
        });
      }
      kickLoop();
      return next;
    });
  };

  const cycleMagnet = () => {
    setMagnetMode((prev) => {
      const next: MagnetMode =
        prev === "attract" ? "repel" : prev === "repel" ? "off" : "attract";
      magnetModeRef.current = next;
      if (magnetRingRef.current) {
        magnetRingRef.current.style.opacity =
          arenaPointerRef.current.active && next !== "off" ? "1" : "0";
      }
      kickLoop();
      return next;
    });
  };

  const onArenaPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (isMobileRef.current || e.pointerType === "touch") return;
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    arenaPointerRef.current.x = px;
    arenaPointerRef.current.y = py;
    arenaPointerRef.current.active = true;

    if (magnetRingRef.current) {
      magnetRingRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%)`;
      magnetRingRef.current.style.opacity =
        magnetModeRef.current !== "off" && !dragMetaRef.current ? "1" : "0";
    }
    kickLoop();
  };

  const onArenaPointerLeave = () => {
    arenaPointerRef.current.active = false;
    if (magnetRingRef.current) {
      magnetRingRef.current.style.opacity = "0";
    }
  };

  const onArenaPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Only pulse on desktop empty-space clicks (not mobile touch or dragging a sticker)
    if (
      isMobileRef.current ||
      e.pointerType === "touch" ||
      e.target !== e.currentTarget ||
      magnetModeRef.current === "off"
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const dir = magnetModeRef.current === "attract" ? 1 : -1;

    bodiesMapRef.current.forEach((b) => {
      const dx = px - b.x;
      const dy = py - b.y;
      const dist = Math.max(16, Math.hypot(dx, dy));
      if (dist < 300) {
        const force = ((300 - dist) / 300) * 10 * dir;
        b.vx += (dx / dist) * force;
        b.vy += (dy / dist) * force;
        b.vAngle += (Math.random() - 0.5) * 4;
      }
    });
    kickLoop();
  };

  const onPointerDown = (
    e: ReactPointerEvent<HTMLDivElement>,
    def: SandboxItemDef
  ) => {
    const arena = arenaRef.current;
    if (!arena) return;
    const { w, h } = boundsRef.current;
    const b = ensureBody(def, w, h);
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    b.dragging = true;
    b.vx = 0;
    b.vy = 0;
    b.vAngle = 0;
    dragMetaRef.current = {
      id: def.id,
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
    def: SandboxItemDef
  ) => {
    const meta = dragMetaRef.current;
    const arena = arenaRef.current;
    if (!meta || meta.id !== def.id || !arena) return;
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(now - meta.lastT, 8);

    const b = bodiesMapRef.current.get(def.id);
    if (!b) return;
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
    paintBody(def, b);
  };

  const onPointerUp = (
    e: ReactPointerEvent<HTMLDivElement>,
    def: SandboxItemDef
  ) => {
    const meta = dragMetaRef.current;
    if (!meta || meta.id !== def.id) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const b = bodiesMapRef.current.get(def.id);
    if (b) b.dragging = false;
    dragMetaRef.current = null;
    kickLoop();
  };

  const renderVisual = (item: SandboxItemDef) => {
    if (item.kind === "sticker") {
      switch (item.id) {
        case "pc":
          return <StickerRetroPC3D className="h-full w-full pointer-events-none" />;
        case "rocket":
          return <StickerRocket3D className="h-full w-full pointer-events-none" />;
        case "coffee":
          return <StickerCoffee3D className="h-full w-full pointer-events-none" />;
        case "cursor":
          return <StickerCursor3D className="h-full w-full pointer-events-none" />;
        case "bolt":
          return <StickerLightning3D className="h-full w-full pointer-events-none" />;
        case "codetag":
          return <StickerCodeTag3D className="h-full w-full pointer-events-none" />;
        case "gamepad":
          return <StickerGamepad3D className="h-full w-full pointer-events-none" />;
        case "headphones":
          return <StickerHeadphones3D className="h-full w-full pointer-events-none" />;
        case "terminal":
          return <StickerTerminal3D className="h-full w-full pointer-events-none" />;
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

  const content = (
    <>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-acc-text">
              <Sparkles className="h-3.5 w-3.5" /> Interactive Tech Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">
              Drag, flick &amp;{" "}
              <span className="font-serif italic font-light text-acc-text">
                explore my stack.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={cycleMagnet}
              className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition cursor-pointer sm:inline-flex ${
                magnetMode === "attract"
                  ? "border-acc bg-acc text-acc-fg hover:bg-acc-soft"
                  : magnetMode === "repel"
                  ? "border-[#FF5A36] bg-[#FF5A36] text-paper hover:bg-[#ff6e4d]"
                  : "border-ink/15 bg-white text-ink hover:border-acc-text"
              }`}
            >
              <Magnet className="h-3.5 w-3.5" />
              {magnetMode === "attract"
                ? "Magnet: Pull"
                : magnetMode === "repel"
                ? "Magnet: Push"
                : "Magnet: Off"}
            </button>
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
          onPointerMove={onArenaPointerMove}
          onPointerLeave={onArenaPointerLeave}
          onPointerDown={onArenaPointerDown}
          className="dot-matrix-light relative mt-7 h-[380px] w-full overflow-hidden rounded-[26px] border border-ink/14 bg-paper-2 shadow-[inset_0_2px_20px_-10px_rgba(15,18,14,0.18)] sm:h-[480px]"
        >
          {/* Glowing Magnetic Cursor Field Ring (desktop only) */}
          <div
            ref={magnetRingRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className={`pointer-events-none absolute left-0 top-0 hidden h-44 w-44 rounded-full border-2 border-dashed transition-opacity duration-200 sm:block ${
              magnetMode === "repel"
                ? "border-[#FF5A36]/60 bg-[radial-gradient(circle,rgba(255,90,54,0.18)_0%,transparent_70%)]"
                : "border-acc-text/60 bg-[radial-gradient(circle,rgba(184,242,29,0.22)_0%,transparent_70%)]"
            }`}
          />

          <p className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
            {isMobileView
              ? "Grab any tech chip"
              : magnetMode === "attract"
              ? "Sweep cursor to attract · Drag to flick"
              : magnetMode === "repel"
              ? "Sweep cursor to repel · Click to blast"
              : "Grab any tech chip"}
          </p>

          {activeItems.map((item) => (
            <div
              key={item.id}
              ref={(node) => {
                if (node) {
                  elMapRef.current.set(item.id, node);
                  const { w, h } = boundsRef.current;
                  paintBody(item, ensureBody(item, w, h));
                } else {
                  elMapRef.current.delete(item.id);
                }
              }}
              onPointerDown={(e) => onPointerDown(e, item)}
              onPointerMove={(e) => onPointerMove(e, item)}
              onPointerUp={(e) => onPointerUp(e, item)}
              onPointerCancel={(e) => onPointerUp(e, item)}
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
    </>
  );

  if (embedded) return content;

  return (
    <section
      aria-label="Interactive sticker sandbox"
      className="border-t border-ink/10 bg-paper py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {content}
      </div>
    </section>
  );
}
