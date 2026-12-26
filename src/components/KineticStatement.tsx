"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  StickerCursor3D,
  StickerLightning3D,
  StickerMicrochip3D,
  StickerRetroPC3D,
} from "./KineticStickers";

/**
 * Goldilocks Kinetic Manifesto — balanced pacing, copy & signature animations:
 * - 3 crisp lines / 10 words:
 *     "I BUILD ✳ WHAT I LEARN, / SHIP CLEAN ✦ INTERFACES, / TURN ⊕ IDEAS TO IMPACT."
 * - 3 signature SVG-glyph portals:
 *     1. 12-pt Starburst ✳ explodes → Vermilion var(--acc)
 *     2. 4-pt Concave Sparkle ✦ explodes → Obsidian var(--ink)
 *     3. Center Dot Iris → 3 glowing var(--acc) glyphs flash alone → Full sentence snaps in
 * - 4 chunky 3D stickers (Retro PC, Pixel Cursor, Lightning Bolt, ESP32 Chip)
 * - Per-letter masked baseline rises + smooth weighted useSpring over 540vh
 */

type BeatId =
  | "iBuild"
  | "star1"
  | "whatILearn"
  | "ship"
  | "clean"
  | "sparkle"
  | "interfaces"
  | "turn"
  | "target"
  | "ideasTo"
  | "impact";

interface SlotPos {
  dx: number;
  dy: number;
  cx: number;
  cy: number;
}

type SlotMap = Record<BeatId, SlotPos>;

const BEAT_IDS: BeatId[] = [
  "iBuild",
  "star1",
  "whatILearn",
  "ship",
  "clean",
  "sparkle",
  "interfaces",
  "turn",
  "target",
  "ideasTo",
  "impact",
];

const ZERO_SLOTS: SlotMap = BEAT_IDS.reduce((acc, id) => {
  acc[id] = { dx: 0, dy: 0, cx: 720, cy: 450 };
  return acc;
}, {} as SlotMap);

const STARBURST_PATH =
  "M50 0 L57.8 20.9 L75 6.7 L71.2 28.8 L93.3 25 L79.1 42.2 L100 50 L79.1 57.8 L93.3 75 L71.2 71.2 L75 93.3 L57.8 79.1 L50 100 L42.2 79.1 L25 93.3 L28.8 71.2 L6.7 75 L20.9 57.8 L0 50 L20.9 42.2 L6.7 25 L28.8 28.8 L25 6.7 L42.2 20.9 Z";

const SPARKLE_PATH =
  "M50 0 C55 34 66 45 100 50 C66 55 55 66 50 100 C45 66 34 55 0 50 C34 45 45 34 50 0 Z";

const CROSSHAIR_PATH =
  "M44 0.4 A50 50 0 0 0 0.4 44 L44 44 Z M56 0.4 L56 44 L99.6 44 A50 50 0 0 0 56 0.4 Z M0.4 56 A50 50 0 0 0 44 99.6 L44 56 Z M56 56 L56 99.6 A50 50 0 0 0 99.6 56 Z";

function StarburstGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block h-[0.78em] w-[0.78em] align-[-0.08em] ${className}`}
    >
      <path d={STARBURST_PATH} />
    </svg>
  );
}

function SparkleGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block h-[0.75em] w-[0.75em] align-[-0.08em] ${className}`}
    >
      <path d={SPARKLE_PATH} />
    </svg>
  );
}

function CrosshairGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={`inline-block h-[0.75em] w-[0.75em] align-[-0.08em] ${className}`}
    >
      <path d={CROSSHAIR_PATH} />
    </svg>
  );
}

/** Single masked rising character */
function MaskedChar({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const y = useTransform(progress, [start, end], ["115%", "0%"]);

  if (char === " ") {
    return <span className="inline-block w-[0.26em]">&nbsp;</span>;
  }
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] pt-[0.04em] -mt-[0.04em]">
      <motion.span style={{ y }} className="inline-block will-change-transform">
        {char}
      </motion.span>
    </span>
  );
}

/** Staggered per-letter baseline masked rise */
function MaskedPhrase({
  text,
  progress,
  range,
}: {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const chars = text.split("");
  const span = Math.max(0.01, range[1] - range[0]);
  const perCharDur = span * 0.68;
  const maxDelay = span - perCharDur;
  const count = Math.max(1, chars.length - 1);

  return (
    <span className="inline-flex whitespace-nowrap">
      {chars.map((char, i) => {
        const start = range[0] + (i / count) * maxDelay;
        return (
          <MaskedChar
            key={`${i}-${char}`}
            char={char}
            progress={progress}
            start={start}
            end={start + perCharDur}
          />
        );
      })}
    </span>
  );
}

/** Smooth overshoot slam-huge → hold → dock into exact inline slot */
function useSlamBeat(
  progress: MotionValue<number>,
  slot: SlotPos,
  isMobile: boolean,
  opts: {
    enter: [number, number];
    dock: [number, number];
    bigScale: number;
    tilt?: number;
    startVisible?: boolean;
  }
) {
  const { enter, dock, bigScale, tilt = 0, startVisible = false } = opts;
  const s = isMobile ? 1 + (bigScale - 1) * 0.42 : bigScale;
  const dockMid = dock[0] + (dock[1] - dock[0]) * 0.8;

  const x = useTransform(progress, [0, dock[0], dockMid, dock[1], 1], [slot.dx, slot.dx, 0, 0, 0]);
  const y = useTransform(
    progress,
    [0, enter[0], enter[1], dock[0], dockMid, dock[1], 1],
    startVisible
      ? [slot.dy, slot.dy, slot.dy, slot.dy, 0, 0, 0]
      : [slot.dy + 30, slot.dy + 30, slot.dy, slot.dy, -3, 0, 0]
  );
  const scale = useTransform(
    progress,
    [0, enter[0], enter[1], dock[0], dockMid, dock[1], 1],
    [s, s, s, s, 0.96, 1, 1]
  );
  const rotate = useTransform(
    progress,
    [0, enter[1], dock[0], dockMid, dock[1], 1],
    [tilt, tilt * 0.65, tilt * 0.35, -tilt * 0.12, 0, 0]
  );
  const opacity = useTransform(
    progress,
    [0, enter[0], Math.min(enter[1], enter[0] + 0.018), 1],
    startVisible ? [1, 1, 1, 1] : [0, 0, 1, 1]
  );

  return { x, y, scale, rotate, opacity };
}

/** Scroll-driven 3D sticker with overshoot pop, arc glide & tilt */
function BeatSticker({
  progress,
  appear,
  exit,
  from,
  to,
  rot,
  className = "",
  children,
}: {
  progress: MotionValue<number>;
  appear: [number, number];
  exit: [number, number];
  from: { x: number; y: number };
  to: { x: number; y: number };
  rot: [number, number];
  className?: string;
  children: ReactNode;
}) {
  const popMid = appear[0] + (appear[1] - appear[0]) * 0.65;
  const x = useTransform(progress, [appear[0], exit[1]], [from.x, to.x]);
  const y = useTransform(progress, [appear[0], exit[1]], [from.y, to.y]);
  const rotate = useTransform(progress, [appear[0], exit[1]], [rot[0], rot[1]]);
  const scale = useTransform(
    progress,
    [appear[0], popMid, appear[1], exit[0], exit[1]],
    [0.2, 1.14, 1, 1.04, 0.25]
  );
  const opacity = useTransform(
    progress,
    [appear[0], appear[0] + 0.02, exit[0], exit[1]],
    [0, 1, 1, 0]
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, rotate, scale, opacity }}
      className={`pointer-events-none absolute will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Exploding SVG glyph portal — rendered at high native vector resolution
 * and scaled UP smoothly from tiny (0.03 → ~1.0–1.8) instead of blowing up
 * a 64px GPU texture 85× (which caused blurry/pixelated edges in Chrome/Brave!).
 */
function GlyphPortal({
  progress,
  range,
  origin,
  finalDiameter,
  renderSize = 1400,
  path,
  fill,
  rotateRange = [0, 0],
  zClass,
}: {
  progress: MotionValue<number>;
  range: [number, number];
  origin: { cx: number; cy: number };
  finalDiameter: number;
  renderSize?: number;
  path: string;
  fill: string;
  rotateRange?: [number, number];
  zClass: string;
}) {
  const startScale = Math.min(0.08, 48 / renderSize);
  const endScale = finalDiameter / renderSize;
  const mid = range[0] + (range[1] - range[0]) * 0.55;
  const scale = useTransform(
    progress,
    [range[0] - 0.002, range[0], mid, range[1]],
    [0, startScale, endScale * 0.24, endScale]
  );
  const rotate = useTransform(progress, [range[0], range[1]], rotateRange);
  const opacity = useTransform(
    progress,
    [range[0] - 0.003, range[0] + 0.003, range[1] + 0.008, range[1] + 0.012],
    [0, 1, 1, 0]
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{
        left: origin.cx - renderSize / 2,
        top: origin.cy - renderSize / 2,
        width: renderSize,
        height: renderSize,
        scale,
        rotate,
        opacity,
      }}
      className={`pointer-events-none absolute origin-center ${zClass}`}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
        <path d={path} fill={fill} />
      </svg>
    </motion.div>
  );
}

/** Static invisible ruler for exact slot deltas & portal origins */
function MeasureLayer({
  anchorRefs,
}: {
  anchorRefs: Record<BeatId, RefObject<HTMLSpanElement | null>>;
}) {
  const lineCls = "flex flex-wrap items-center justify-center gap-x-[0.24em] sm:gap-x-[0.28em]";
  return (
    <div
      aria-hidden="true"
      className="invisible pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="mx-auto w-full max-w-[1220px] px-5 text-center sm:px-8">
        <p className="font-display text-[clamp(2.1rem,5.9vw,5.4rem)] font-bold uppercase leading-[1.06] tracking-[-0.04em]">
          <span className={lineCls}>
            <span ref={anchorRefs.iBuild} className="inline-block">I BUILD</span>
            <span ref={anchorRefs.star1} className="inline-block"><StarburstGlyph /></span>
            <span ref={anchorRefs.whatILearn} className="inline-block">WHAT I LEARN,</span>
          </span>
          <span className={`${lineCls} mt-[0.06em]`}>
            <span ref={anchorRefs.ship} className="inline-block">SHIP</span>
            <span ref={anchorRefs.clean} className="inline-block">CLEAN</span>
            <span ref={anchorRefs.sparkle} className="inline-block"><SparkleGlyph /></span>
            <span ref={anchorRefs.interfaces} className="inline-block">INTERFACES,</span>
          </span>
          <span className={`${lineCls} mt-[0.06em]`}>
            <span ref={anchorRefs.turn} className="inline-block">TURN</span>
            <span ref={anchorRefs.target} className="inline-block"><CrosshairGlyph /></span>
            <span ref={anchorRefs.ideasTo} className="inline-block">IDEAS TO</span>
            <span ref={anchorRefs.impact} className="inline-block">IMPACT.</span>
          </span>
        </p>
      </div>
    </div>
  );
}

/**
 * Mobile Manifesto (< 640px) — simple, crisp, 60fps Star ✳ + Pizza/Pie-Wheel ⊕ portals!
 * Short 280vh scroll runway (2–3 easy thumb swipes), high-res sharp vector shapes,
 * floating 3D stickers, zero lag or blurry edges.
 */
function MobileKineticManifesto() {
  const wrapperRef = useRef<HTMLElement>(null);

  const { scrollYProgress: rawProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(rawProgress, {
    stiffness: 200,
    damping: 32,
    mass: 0.35,
    restDelta: 0.0005,
  });

  // High-res centered 760px vector box scaled cleanly from tiny -> screen-filling (zero blur!)
  const starScale = useTransform(progress, [0.16, 0.28, 0.36], [0, 0.55, 2.4]);
  const starRot = useTransform(progress, [0.16, 0.36], [0, 42]);
  const starOp = useTransform(progress, [0.15, 0.19, 0.37, 0.39], [0, 1, 1, 0]);

  const pizzaScale = useTransform(progress, [0.54, 0.66, 0.74], [0, 0.6, 2.1]);
  const pizzaRot = useTransform(progress, [0.54, 0.74], [0, 130]);
  const pizzaOp = useTransform(progress, [0.53, 0.57, 0.75, 0.77], [0, 1, 1, 0]);

  // Clean stage visibility layers stacked strictly z-1 -> z-5
  const showVermilion = useTransform(progress, [0.35, 0.36, 0.75, 0.76], [0, 1, 1, 0]);
  const showFinale = useTransform(progress, [0.73, 0.745], [0, 1]);

  // Subtle stage text fades
  const s1TextY = useTransform(progress, [0, 0.2], [0, -18]);
  const s2TextOp = useTransform(progress, [0.36, 0.44], [0, 1]);
  const s2TextY = useTransform(progress, [0.36, 0.46], [24, 0]);
  const s3GlyphScale = useTransform(progress, [0.74, 0.82, 0.88], [0.7, 1.18, 1]);
  const s3WordsOp = useTransform(progress, [0.8, 0.88], [0, 1]);
  const s3WordsY = useTransform(progress, [0.8, 0.88], [16, 0]);

  const textCls =
    "font-display text-[clamp(2.15rem,9.4vw,3.15rem)] font-bold uppercase leading-[1.08] tracking-[-0.04em]";

  return (
    <section
      ref={wrapperRef}
      aria-label="Engineering manifesto"
      className="relative h-[280vh] bg-ink"
    >
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-ink">
        {/* STAGE 1 (z-1): Dark var(--ink) — I BUILD ✳ WHAT I LEARN, + 3D Retro PC */}
        <div className="absolute inset-0 z-[1] flex items-center justify-center bg-ink px-5">
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -8, 0], rotate: [-6, 3, -6] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute right-5 top-20 w-[82px]"
          >
            <StickerRetroPC3D />
          </motion.div>

          <motion.div style={{ y: s1TextY }} className="relative z-10 text-center">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E978E]">
              Principle
            </p>
            <p className={`${textCls} text-paper`}>
              I BUILD{" "}
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="inline-block text-acc"
              >
                <StarburstGlyph />
              </motion.span>
              <br />
              <span className="text-acc">WHAT I LEARN,</span>
            </p>
          </motion.div>
        </div>

        {/* PORTAL #1 (z-2): Simple crisp expanding Star ✳ -> Vermilion var(--acc) */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: starScale,
            rotate: starRot,
            opacity: starOp,
            width: 760,
            height: 760,
          }}
          className="pointer-events-none absolute z-[2] origin-center"
        >
          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
            <path d={STARBURST_PATH} fill="var(--acc)" />
          </svg>
        </motion.div>

        {/* STAGE 2 (z-3): Vermilion var(--acc) — SHIP CLEAN ✦ UI, + Lightning & Cursor */}
        <motion.div
          style={{ opacity: showVermilion }}
          className="absolute inset-0 z-[3] flex items-center justify-center bg-acc px-5"
        >
          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -10, 0], rotate: [-12, -3, -12] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-16 left-5 w-[60px]"
          >
            <StickerLightning3D invert />
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, -8, 0], rotate: [12, 2, 12] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-14 right-6 w-[62px]"
          >
            <StickerCursor3D invert />
          </motion.div>

          <motion.div
            style={{ opacity: s2TextOp, y: s2TextY }}
            className="relative z-10 text-center"
          >
            <p className={`${textCls} text-ink`}>
              SHIP CLEAN{" "}
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block text-acc-cream"
              >
                <SparkleGlyph />
              </motion.span>
              <br />
              INTERFACES,
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/70">
              Keep scrolling ↓
            </p>
          </motion.div>
        </motion.div>

        {/* PORTAL #2 (z-4): Spinning 4-Slice Pizza / Pie Wheel ⊕ -> Obsidian var(--ink) */}
        <motion.div
          aria-hidden="true"
          style={{
            scale: pizzaScale,
            rotate: pizzaRot,
            opacity: pizzaOp,
            width: 760,
            height: 760,
          }}
          className="pointer-events-none absolute z-[4] origin-center"
        >
          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
            <path d={CROSSHAIR_PATH} fill="var(--ink)" />
          </svg>
        </motion.div>

        {/* STAGE 3 (z-5): Dark Finale — 3 glowing glyphs -> Full crisp statement */}
        <motion.div
          style={{ opacity: showFinale }}
          className="absolute inset-0 z-[5] flex items-center justify-center bg-ink px-5"
        >
          <div className="relative z-10 text-center">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E978E]">
              Principle
            </p>
            <div className={`${textCls} flex flex-col items-center gap-y-[0.08em] text-paper`}>
              <div className="flex flex-wrap items-center justify-center gap-x-[0.26em]">
                <motion.span style={{ opacity: s3WordsOp, y: s3WordsY }} className="inline-block">
                  I BUILD
                </motion.span>
                <motion.span
                  style={{ scale: s3GlyphScale }}
                  className="inline-flex items-center text-acc"
                >
                  <StarburstGlyph />
                </motion.span>
                <motion.span
                  style={{ opacity: s3WordsOp, y: s3WordsY }}
                  className="inline-block text-acc"
                >
                  CLEAN
                </motion.span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-[0.26em]">
                <motion.span style={{ opacity: s3WordsOp, y: s3WordsY }} className="inline-block">
                  INTERFACES
                </motion.span>
                <motion.span
                  style={{ scale: s3GlyphScale }}
                  className="inline-flex items-center text-acc"
                >
                  <SparkleGlyph />
                </motion.span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-[0.26em]">
                <motion.span style={{ opacity: s3WordsOp, y: s3WordsY }} className="inline-block">
                  TURN
                </motion.span>
                <motion.span
                  style={{ scale: s3GlyphScale }}
                  className="inline-flex items-center text-acc"
                >
                  <CrosshairGlyph />
                </motion.span>
                <motion.span
                  style={{ opacity: s3WordsOp, y: s3WordsY }}
                  className="inline-block text-acc"
                >
                  IDEAS REAL.
                </motion.span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function KineticStatement() {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsSmallScreen(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const [slots, setSlots] = useState<SlotMap>(ZERO_SLOTS);
  const [stageSize, setStageSize] = useState({ w: 1440, h: 900 });
  const isMobile = stageSize.w < 640;

  const rIBuild = useRef<HTMLSpanElement | null>(null);
  const rStar1 = useRef<HTMLSpanElement | null>(null);
  const rWhatILearn = useRef<HTMLSpanElement | null>(null);
  const rShip = useRef<HTMLSpanElement | null>(null);
  const rClean = useRef<HTMLSpanElement | null>(null);
  const rSparkle = useRef<HTMLSpanElement | null>(null);
  const rInterfaces = useRef<HTMLSpanElement | null>(null);
  const rTurn = useRef<HTMLSpanElement | null>(null);
  const rTarget = useRef<HTMLSpanElement | null>(null);
  const rIdeasTo = useRef<HTMLSpanElement | null>(null);
  const rImpact = useRef<HTMLSpanElement | null>(null);

  const anchorRefs: Record<BeatId, RefObject<HTMLSpanElement | null>> = useMemo(
    () => ({
      iBuild: rIBuild,
      star1: rStar1,
      whatILearn: rWhatILearn,
      ship: rShip,
      clean: rClean,
      sparkle: rSparkle,
      interfaces: rInterfaces,
      turn: rTurn,
      target: rTarget,
      ideasTo: rIdeasTo,
      impact: rImpact,
    }),
    []
  );

  useLayoutEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const measure = () => {
      const sRect = stageEl.getBoundingClientRect();
      const stageCX = sRect.width / 2;
      const stageCY = sRect.height / 2;
      setStageSize({ w: sRect.width, h: sRect.height });

      const next = {} as SlotMap;
      for (const id of BEAT_IDS) {
        const el = anchorRefs[id].current;
        if (!el) {
          next[id] = { dx: 0, dy: 0, cx: stageCX, cy: stageCY };
          continue;
        }
        const rect = el.getBoundingClientRect();
        const cx = rect.left - sRect.left + rect.width / 2;
        const cy = rect.top - sRect.top + rect.height / 2;
        next[id] = {
          dx: Math.round(stageCX - cx),
          dy: Math.round(stageCY - cy),
          cx: Math.round(cx),
          cy: Math.round(cy),
        };
      }
      setSlots(next);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stageEl);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [anchorRefs]);

  const { scrollYProgress: rawProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Tightly-locked smooth spring paired with a tall 1000vh runway:
  // physically slower per scroll notch while ALWAYS staying synced to your scrollbar!
  const progress = useSpring(rawProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.45,
    restDelta: 0.0004,
  });

  // Guaranteed viewport-covering portal diameters (px) — rendered sharp from high-res base!
  const cornerDist = (x: number, y: number) =>
    Math.hypot(Math.max(x, stageSize.w - x), Math.max(y, stageSize.h - y));
  const portalRenderSize = isMobile ? 960 : 1800;
  // Inner notch radius in viewBox 0..100: starburst ≈ 32, concave sparkle ≈ 18, crosshair outer ≈ 48
  const star1Diameter = Math.ceil((cornerDist(slots.star1.cx, slots.star1.cy) / 0.31) * 1.15);
  const sparkleDiameter = Math.ceil((cornerDist(slots.sparkle.cx, slots.sparkle.cy) / 0.175) * 1.14);
  const targetDiameter = Math.ceil((cornerDist(slots.target.cx, slots.target.cy) / 0.46) * 1.25);

  // Instant clean stage swaps strictly ON TOP of flooded portals (z-1 → z-9)
  const showL2 = useTransform(progress, [0.205, 0.208, 0.476, 0.48], [0, 1, 1, 0]);
  const showL3 = useTransform(progress, [0.47, 0.473, 0.636, 0.64], [0, 1, 1, 0]);
  const showL4 = useTransform(progress, [0.63, 0.633, 0.86, 0.865], [0, 1, 1, 0]);

  // Native pure-vector center dot iris clipPath on Stage 5 (100% razor sharp at 8K!)
  const irisRadius = useTransform(progress, [0.785, 0.855], ["0%", "150%"]);
  const irisClip = useTransform(irisRadius, (r) => `circle(${r} at 50% 50%)`);

  // Stage 1 (Dark): I BUILD ✳
  const iBuild = useSlamBeat(progress, slots.iBuild, isMobile, {
    enter: [0, 0.03],
    dock: [0.055, 0.125],
    bigScale: 2.15,
    tilt: -1.8,
    startVisible: true,
  });
  const star1Scale = useTransform(progress, [0.1, 0.135, 0.16], [0, 1.25, 1.42]);
  const star1Rot = useTransform(progress, [0.1, 0.16], [-30, 22]);
  const star1Op = useTransform(progress, [0.1, 0.125], [0, 1]);

  // Stage 2 (Vermilion): WHAT I LEARN, → SHIP CLEAN ✦ INTERFACES,
  const whatILearn = useSlamBeat(progress, slots.whatILearn, isMobile, {
    enter: [0.21, 0.255],
    dock: [0.27, 0.315],
    bigScale: 1.75,
    tilt: 1.4,
  });
  const ship = useSlamBeat(progress, slots.ship, isMobile, {
    enter: [0.305, 0.345],
    dock: [0.355, 0.39],
    bigScale: 2.1,
    tilt: -1.8,
  });
  const cleanOp = useTransform(progress, [0.35, 0.39], [0, 1]);
  const sparkleOp = useTransform(progress, [0.375, 0.405], [0, 1]);
  const sparkleScale = useTransform(progress, [0.375, 0.405, 0.425], [0.4, 1.15, 1.3]);
  const interfacesOp = useTransform(progress, [0.37, 0.41], [0, 1]);
  const priorDimL2 = useTransform(progress, [0.21, 0.25, 0.38, 0.42], [0.22, 0.22, 0.22, 1]);

  // Stage 3 (Dark): TURN ⊕ (⊕ spins/pulses right before exploding Vermilion!)
  const line12DimL3 = useTransform(progress, [0.475, 0.51, 0.56, 0.585], [0.24, 0.24, 0.55, 0.85]);
  const turnOp = useTransform(progress, [0.49, 0.535], [0, 1]);
  const targetScale = useTransform(progress, [0.51, 0.555, 0.585], [0.35, 1.25, 1.4]);
  const targetRot = useTransform(progress, [0.51, 0.585], [-45, 32]);

  // Stage 4 (Vermilion): IDEAS TO + IMPACT. slam after spinning ⊕ floods screen!
  const priorDimL4 = useTransform(progress, [0.635, 0.675, 0.74, 0.785], [0.25, 0.25, 0.25, 1]);
  const ideasToOp = useTransform(progress, [0.638, 0.678], [0, 1]);
  const impact = useSlamBeat(progress, slots.impact, isMobile, {
    enter: [0.67, 0.705],
    dock: [0.725, 0.775],
    bigScale: 2.45,
    tilt: -1.6,
  });

  // Finale (Stage 5 Dark): 3 glowing glyphs visible IMMEDIATELY inside iris → text snaps in!
  const finalGlyphScale = useTransform(progress, [0.84, 0.885, 0.925], [1, 1.16, 1]);
  const finalWordsOp = useTransform(progress, [0.885, 0.935], [0, 1]);
  const finalWordsY = useTransform(progress, [0.885, 0.935], [14, 0]);

  const lineCls = "flex flex-wrap items-center justify-center gap-x-[0.24em] sm:gap-x-[0.28em]";
  const baseText = "font-display text-[clamp(2.1rem,5.9vw,5.4rem)] font-bold uppercase leading-[1.06] tracking-[-0.04em]";

  if (isSmallScreen && !reducedMotion) {
    return <MobileKineticManifesto />;
  }

  if (reducedMotion) {
    return (
      <section className="flex min-h-[68svh] items-center justify-center bg-ink px-5 py-24">
        <div className="mx-auto max-w-[1220px] text-center">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E978E]">
            Principle
          </p>
          <p className={`${baseText} text-paper`}>
            I BUILD <span className="text-acc"><StarburstGlyph /></span>{" "}
            <span className="text-acc">WHAT I LEARN,</span>
            <br />
            <span className="text-acc">SHIP</span> CLEAN{" "}
            <span className="text-acc"><SparkleGlyph /></span> INTERFACES,
            <br />
            TURN <span className="text-acc"><CrosshairGlyph /></span> IDEAS TO{" "}
            <span className="text-acc">IMPACT.</span>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      aria-label="Engineering manifesto"
      className="relative h-[1000vh] bg-ink"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-ink"
      >
        <MeasureLayer anchorRefs={anchorRefs} />

        <h2 className="sr-only">
          I build what I learn, ship clean interfaces, turn ideas to impact.
        </h2>

        {/* STAGE 1 (z-1): Dark var(--ink) — "I BUILD ✳" + 3D Retro PC */}
        <div className="absolute inset-0 z-[1] flex items-center justify-center bg-ink">
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <BeatSticker
              progress={progress}
              appear={[0.0, 0.05]}
              exit={[0.17, 0.22]}
              from={{ x: -24, y: 50 }}
              to={{ x: 20, y: -35 }}
              rot={[-12, 8]}
              className="bottom-[9%] left-[6%] w-[136px] lg:w-[172px]"
            >
              <StickerRetroPC3D />
            </BeatSticker>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1220px] select-none px-5 text-center sm:px-8">
            <p className={`${baseText} text-paper`}>
              <span className={lineCls}>
                <motion.span
                  style={{ x: iBuild.x, y: iBuild.y, scale: iBuild.scale, rotate: iBuild.rotate, opacity: iBuild.opacity }}
                  className="inline-block will-change-transform"
                >
                  I BUILD
                </motion.span>
                <motion.span
                  style={{ scale: star1Scale, rotate: star1Rot, opacity: star1Op }}
                  className="inline-block text-acc will-change-transform"
                >
                  <StarburstGlyph />
                </motion.span>
                <span className="inline-block opacity-0">WHAT I LEARN,</span>
              </span>
              <span className={`${lineCls} mt-[0.06em] opacity-0`}>
                <span>SHIP</span><span>CLEAN</span><SparkleGlyph /><span>INTERFACES,</span>
              </span>
              <span className={`${lineCls} mt-[0.06em] opacity-0`}>
                <span>TURN</span><CrosshairGlyph /><span>IDEAS TO</span><span>IMPACT.</span>
              </span>
            </p>
          </div>
        </div>

        {/* PORTAL #1 (z-2): Starburst ✳ explodes into Vermilion var(--acc) */}
        <GlyphPortal
          progress={progress}
          range={[0.16, 0.21]}
          origin={slots.star1}
          finalDiameter={star1Diameter}
          renderSize={portalRenderSize}
          path={STARBURST_PATH}
          fill="var(--acc)"
          rotateRange={[0, 26]}
          zClass="z-[2]"
        />

        {/* STAGE 2 (z-3): Vermilion var(--acc) — 3D Cursor & Lightning Bolt */}
        <motion.div
          style={{ opacity: showL2 }}
          className="absolute inset-0 z-[3] flex items-center justify-center bg-acc"
        >
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <BeatSticker
              progress={progress}
              appear={[0.215, 0.26]}
              exit={[0.38, 0.42]}
              from={{ x: 50, y: 95 }}
              to={{ x: -34, y: -65 }}
              rot={[16, -12]}
              className="bottom-[7%] right-[7%] w-[98px] lg:w-[132px]"
            >
              <StickerCursor3D invert />
            </BeatSticker>

            <BeatSticker
              progress={progress}
              appear={[0.3, 0.345]}
              exit={[0.42, 0.46]}
              from={{ x: -24, y: 105 }}
              to={{ x: 20, y: -85 }}
              rot={[-16, 10]}
              className="bottom-[9%] left-[7%] w-[86px] lg:w-[116px]"
            >
              <StickerLightning3D invert />
            </BeatSticker>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1220px] select-none px-5 text-center sm:px-8">
            <p className={`${baseText} text-ink`}>
              <span className={lineCls}>
                <motion.span style={{ opacity: priorDimL2 }} className="inline-block">I BUILD</motion.span>
                <motion.span style={{ opacity: priorDimL2 }} className="inline-block"><StarburstGlyph /></motion.span>
                <motion.span
                  style={{ x: whatILearn.x, y: whatILearn.y, scale: whatILearn.scale, rotate: whatILearn.rotate, opacity: whatILearn.opacity }}
                  className="inline-block will-change-transform"
                >
                  <MaskedPhrase text="WHAT I LEARN," progress={progress} range={[0.21, 0.27]} />
                </motion.span>
              </span>
              <span className={`${lineCls} mt-[0.06em]`}>
                <motion.span
                  style={{ x: ship.x, y: ship.y, scale: ship.scale, rotate: ship.rotate, opacity: ship.opacity }}
                  className="inline-block will-change-transform"
                >
                  <MaskedPhrase text="SHIP" progress={progress} range={[0.305, 0.35]} />
                </motion.span>
                <motion.span style={{ opacity: cleanOp }} className="inline-block">
                  <MaskedPhrase text="CLEAN" progress={progress} range={[0.35, 0.39]} />
                </motion.span>
                <motion.span
                  style={{ opacity: sparkleOp, scale: sparkleScale }}
                  className="inline-block will-change-transform"
                >
                  <SparkleGlyph />
                </motion.span>
                <motion.span style={{ opacity: interfacesOp }} className="inline-block">
                  <MaskedPhrase text="INTERFACES," progress={progress} range={[0.37, 0.415]} />
                </motion.span>
              </span>
              <span className={`${lineCls} mt-[0.06em] opacity-0`}>
                <span>TURN</span><CrosshairGlyph /><span>IDEAS TO</span><span>IMPACT.</span>
              </span>
            </p>
          </div>
        </motion.div>

        {/* PORTAL #2 (z-4): Concave Sparkle ✦ explodes into Obsidian var(--ink) */}
        <GlyphPortal
          progress={progress}
          range={[0.425, 0.474]}
          origin={slots.sparkle}
          finalDiameter={sparkleDiameter}
          renderSize={portalRenderSize}
          path={SPARKLE_PATH}
          fill="var(--ink)"
          rotateRange={[0, 12]}
          zClass="z-[4]"
        />

        {/* STAGE 3 (z-5): Dark var(--ink) — TURN ⊕ (spinning portal trigger!) */}
        <motion.div
          style={{ opacity: showL3 }}
          className="absolute inset-0 z-[5] flex items-center justify-center bg-ink"
        >
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <BeatSticker
              progress={progress}
              appear={[0.485, 0.53]}
              exit={[0.575, 0.615]}
              from={{ x: 40, y: 80 }}
              to={{ x: -24, y: -48 }}
              rot={[14, -10]}
              className="bottom-[9%] right-[7%] w-[112px] lg:w-[144px]"
            >
              <StickerMicrochip3D />
            </BeatSticker>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1220px] select-none px-5 text-center sm:px-8">
            <p className={`${baseText} text-paper`}>
              <motion.span style={{ opacity: line12DimL3 }} className={lineCls}>
                <span>I BUILD</span>
                <span className="text-acc"><StarburstGlyph /></span>
                <span className="text-acc">WHAT I LEARN,</span>
              </motion.span>
              <motion.span style={{ opacity: line12DimL3 }} className={`${lineCls} mt-[0.06em]`}>
                <span className="text-acc">SHIP</span>
                <span>CLEAN</span>
                <span className="text-acc"><SparkleGlyph /></span>
                <span>INTERFACES,</span>
              </motion.span>
              <span className={`${lineCls} mt-[0.06em]`}>
                <motion.span style={{ opacity: turnOp }} className="inline-block">
                  <MaskedPhrase text="TURN" progress={progress} range={[0.49, 0.535]} />
                </motion.span>
                <motion.span
                  style={{ scale: targetScale, rotate: targetRot }}
                  className="inline-block text-acc will-change-transform"
                >
                  <CrosshairGlyph />
                </motion.span>
                <span className="inline-block opacity-0">IDEAS TO</span>
                <span className="inline-block opacity-0">IMPACT.</span>
              </span>
            </p>
          </div>
        </motion.div>

        {/* PORTAL #3 (z-6): Spinning 4-quadrant Crosshair ⊕ explodes Vermilion var(--acc)! */}
        <GlyphPortal
          progress={progress}
          range={[0.585, 0.635]}
          origin={slots.target}
          finalDiameter={targetDiameter}
          renderSize={portalRenderSize}
          path={CROSSHAIR_PATH}
          fill="var(--acc)"
          rotateRange={[0, 120]}
          zClass="z-[6]"
        />

        {/* STAGE 4 (z-7): Vermilion var(--acc) — IDEAS TO + IMPACT. slam! */}
        <motion.div
          style={{ opacity: showL4 }}
          className="absolute inset-0 z-[7] flex items-center justify-center bg-acc"
        >
          <div className="relative z-10 mx-auto w-full max-w-[1220px] select-none px-5 text-center sm:px-8">
            <p className={`${baseText} text-ink`}>
              <motion.span style={{ opacity: priorDimL4 }} className={lineCls}>
                <span>I BUILD</span>
                <StarburstGlyph />
                <span>WHAT I LEARN,</span>
              </motion.span>
              <motion.span style={{ opacity: priorDimL4 }} className={`${lineCls} mt-[0.06em]`}>
                <span>SHIP</span>
                <span>CLEAN</span>
                <SparkleGlyph />
                <span>INTERFACES,</span>
              </motion.span>
              <span className={`${lineCls} mt-[0.06em]`}>
                <motion.span style={{ opacity: priorDimL4 }} className="inline-block">TURN</motion.span>
                <motion.span style={{ opacity: priorDimL4 }} className="inline-block"><CrosshairGlyph /></motion.span>
                <motion.span style={{ opacity: ideasToOp }} className="inline-block">
                  <MaskedPhrase text="IDEAS TO" progress={progress} range={[0.638, 0.678]} />
                </motion.span>
                <motion.span
                  style={{ x: impact.x, y: impact.y, scale: impact.scale, rotate: impact.rotate, opacity: impact.opacity }}
                  className="inline-block will-change-transform"
                >
                  <MaskedPhrase text="IMPACT." progress={progress} range={[0.67, 0.715]} />
                </motion.span>
              </span>
            </p>
          </div>
        </motion.div>

        {/* STAGE 5 (z-9): Razor-sharp CSS circle() iris → 3 glowing glyphs → full statement */}
        <motion.div
          style={{ clipPath: irisClip }}
          className="absolute inset-0 z-[9] flex items-center justify-center bg-ink"
        >
          <div className="relative z-10 mx-auto w-full max-w-[1220px] select-none px-5 text-center sm:px-8">
            <p className={`${baseText} text-paper`}>
              <span className={lineCls}>
                <motion.span style={{ opacity: finalWordsOp, y: finalWordsY }} className="inline-block">
                  I BUILD
                </motion.span>
                <motion.span
                  style={{ scale: finalGlyphScale }}
                  className="inline-block text-acc will-change-transform"
                >
                  <StarburstGlyph />
                </motion.span>
                <motion.span
                  style={{ opacity: finalWordsOp, y: finalWordsY }}
                  className="inline-block text-acc"
                >
                  WHAT I LEARN,
                </motion.span>
              </span>
              <span className={`${lineCls} mt-[0.06em]`}>
                <motion.span
                  style={{ opacity: finalWordsOp, y: finalWordsY }}
                  className="inline-block text-acc"
                >
                  SHIP
                </motion.span>
                <motion.span style={{ opacity: finalWordsOp, y: finalWordsY }} className="inline-block">
                  CLEAN
                </motion.span>
                <motion.span
                  style={{ scale: finalGlyphScale }}
                  className="inline-block text-acc will-change-transform"
                >
                  <SparkleGlyph />
                </motion.span>
                <motion.span style={{ opacity: finalWordsOp, y: finalWordsY }} className="inline-block">
                  INTERFACES,
                </motion.span>
              </span>
              <span className={`${lineCls} mt-[0.06em]`}>
                <motion.span style={{ opacity: finalWordsOp, y: finalWordsY }} className="inline-block">
                  TURN
                </motion.span>
                <motion.span
                  style={{ scale: finalGlyphScale }}
                  className="inline-block text-acc will-change-transform"
                >
                  <CrosshairGlyph />
                </motion.span>
                <motion.span style={{ opacity: finalWordsOp, y: finalWordsY }} className="inline-block">
                  IDEAS TO
                </motion.span>
                <motion.span
                  style={{ opacity: finalWordsOp, y: finalWordsY }}
                  className="inline-block text-acc"
                >
                  IMPACT.
                </motion.span>
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
