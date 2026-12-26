"use client";

import {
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
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  StickerCodeTag3D,
  StickerCoffee3D,
  StickerCursor3D,
  StickerLightning3D,
  StickerMicrochip3D,
  StickerRetroPC3D,
  StickerSparkle3D,
} from "./KineticStickers";

/**
 * Scroll-Driven Kinetic Manifesto with EXACT SVG-Glyph Portal Transitions
 * Reverse-engineered at 8–10 fps from Animation 2.mp4 (joseadrianbuctuanon.dev),
 * in Ankush Shaw's Obsidian (#111013) + Vermilion (#FF4D1F) + Warm Paper (#F4F1EB) palette:
 *
 *  1. Dark #111013:   "I BUILD" slams huge dead-center → docks; 12-pt Starburst ✳ pulses
 *  2. PORTAL #1:      The actual ✳ Starburst EXPLODES outward from its exact slot until
 *                     its spiky rays flood the entire screen in Vermilion #FF4D1F!
 *  3. Vermilion:      "WHAT I LEARN," (per-letter masked wave) + "SHIP" + "CLEAN INTERFACES,"
 *                     with 3D Sparkle, Cursor, Lightning Bolt & Coffee Mug stickers
 *  4. PORTAL #2:      The actual 4-pt concave Sparkle ✦ EXPLODES outward into a giant
 *                     curved Obsidian star swallowing the entire screen in #111013!
 *  5. Dark #111013:   "CODE", "FOR HUMANS,", "AND" stagger/dock with 3D Cursor & Sparkle
 *  6. PORTAL #3:      The actual 4-quadrant Crosshair ⊕ SPINS & EXPLODES into 4 giant
 *                     pie-slice quadrants flooding the screen in Vermilion #FF4D1F!
 *  7. Vermilion:      "TURN ⊕ IT INTO" snaps in (3D ESP32 chip!) → "IMPACT." slams MASSIVE
 *                     and docks with Lightning Bolt & Sparkle
 *  8. PORTAL #4:      Black center dot iris expands → Pure black beat with ONLY the
 *                     3 glowing #FF4D1F glyphs (✳, ✦, ⊕) floating alone → Full crisp
 *                     statement snaps in around them!
 */

type BeatId =
  | "iBuild"
  | "star1"
  | "whatILearn"
  | "ship"
  | "cleanInterfaces"
  | "code"
  | "star2"
  | "forHumans"
  | "and"
  | "turn"
  | "target"
  | "itInto"
  | "impact";

interface SlotPos {
  dx: number; // delta from slot center to stage center (for slam-from-center)
  dy: number;
  cx: number; // slot center X relative to stage left (for portal explosion origin)
  cy: number; // slot center Y relative to stage top
}

type SlotMap = Record<BeatId, SlotPos>;

const BEAT_IDS: BeatId[] = [
  "iBuild",
  "star1",
  "whatILearn",
  "ship",
  "cleanInterfaces",
  "code",
  "star2",
  "forHumans",
  "and",
  "turn",
  "target",
  "itInto",
  "impact",
];

const ZERO_SLOTS: SlotMap = BEAT_IDS.reduce((acc, id) => {
  acc[id] = { dx: 0, dy: 0, cx: 720, cy: 450 };
  return acc;
}, {} as SlotMap);

/** Exact shared SVG path geometry for inline glyphs AND exploding portals */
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
      className={`inline-block h-[0.76em] w-[0.76em] align-[-0.08em] ${className}`}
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
      className={`inline-block h-[0.76em] w-[0.76em] align-[-0.08em] ${className}`}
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
  staticMode,
}: {
  char: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
  staticMode?: boolean;
}) {
  const y = useTransform(progress, [start, end], ["115%", "0%"]);

  if (char === " ") {
    return <span className="inline-block w-[0.26em]">&nbsp;</span>;
  }
  if (staticMode) {
    return <span className="inline-block">{char}</span>;
  }
  return (
    <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] pt-[0.04em] -mt-[0.04em]">
      <motion.span style={{ y }} className="inline-block will-change-transform">
        {char}
      </motion.span>
    </span>
  );
}

/** Staggered per-letter baseline masked wipe (exact `WHAT I NOTIC-` feel) */
function MaskedPhrase({
  text,
  progress,
  range,
  staticMode,
}: {
  text: string;
  progress: MotionValue<number>;
  range: [number, number];
  staticMode?: boolean;
}) {
  const chars = text.split("");
  const span = Math.max(0.008, range[1] - range[0]);
  const perCharDur = span * 0.56;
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
            staticMode={staticMode}
          />
        );
      })}
    </span>
  );
}

interface BeatMotion {
  x: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  rotate: MotionValue<number>;
  opacity: MotionValue<number>;
}

/** Elastic overshoot slam-huge → hold → snappy dock into measured inline slot */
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
    extraOffset?: { x: number; y: number };
  }
): BeatMotion {
  const {
    enter,
    dock,
    bigScale,
    tilt = 0,
    startVisible = false,
    extraOffset = { x: 0, y: 0 },
  } = opts;
  const s = isMobile ? 1 + (bigScale - 1) * 0.42 : bigScale;
  const sx = slot.dx + extraOffset.x;
  const sy = slot.dy + extraOffset.y;

  const dockMid = dock[0] + (dock[1] - dock[0]) * 0.82;
  const enterMid = enter[0] + (enter[1] - enter[0]) * 0.65;

  const x = useTransform(progress, [0, dock[0], dockMid, dock[1], 1], [sx, sx, 0, 0, 0]);
  const y = useTransform(
    progress,
    [0, enter[0], enterMid, enter[1], dock[0], dockMid, dock[1], 1],
    startVisible
      ? [sy, sy, sy, sy, sy, 0, 0, 0]
      : [sy + 38, sy + 38, sy - 6, sy, sy, -4, 0, 0]
  );
  const scale = useTransform(
    progress,
    [0, enter[0], enterMid, enter[1], dock[0], dockMid, dock[1], 1],
    startVisible
      ? [s, s, s, s, s, 0.96, 1, 1]
      : [s * 0.84, s * 0.84, s * 1.08, s, s, 0.95, 1, 1]
  );
  const rotate = useTransform(
    progress,
    [0, enter[1], dock[0], dockMid, dock[1], 1],
    [tilt, tilt * 0.7, tilt * 0.45, -tilt * 0.14, 0, 0]
  );
  const opacity = useTransform(
    progress,
    [0, enter[0], Math.min(enter[1], enter[0] + 0.012), 1],
    startVisible ? [1, 1, 1, 1] : [0, 0, 1, 1]
  );

  return { x, y, scale, rotate, opacity };
}

/** Independent scroll-driven 3D sticker with overshoot pop-in, arc travel, tilt & exit */
function BeatSticker({
  progress,
  appear,
  exit,
  from,
  to,
  rot,
  scalePeak = 1.16,
  className = "",
  children,
}: {
  progress: MotionValue<number>;
  appear: [number, number];
  exit: [number, number];
  from: { x: number; y: number };
  to: { x: number; y: number };
  rot: [number, number];
  scalePeak?: number;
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
    [0.15, scalePeak, 1, 1.05, 0.2]
  );
  const opacity = useTransform(
    progress,
    [appear[0], appear[0] + 0.014, exit[0], exit[1]],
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

/** Giant exploding SVG glyph portal expanding straight from a word's exact inline center */
function GlyphPortal({
  progress,
  range,
  origin,
  maxScale,
  path,
  fill,
  rotateRange = [0, 0],
  isCircle = false,
  baseSize = 64,
  zClass = "z-[2]",
}: {
  progress: MotionValue<number>;
  range: [number, number];
  origin: { cx: number; cy: number };
  maxScale: number;
  path?: string;
  fill: string;
  rotateRange?: [number, number];
  isCircle?: boolean;
  baseSize?: number;
  zClass?: string;
}) {
  // Exponential-feeling ease curve so portal explodes swiftly and fills cleanly
  const mid = range[0] + (range[1] - range[0]) * 0.55;
  const scale = useTransform(
    progress,
    [range[0] - 0.002, range[0], mid, range[1]],
    [0, 0.85, maxScale * 0.22, maxScale]
  );
  const rotate = useTransform(progress, [range[0], range[1]], rotateRange);
  const opacity = useTransform(
    progress,
    [range[0] - 0.003, range[0] + 0.002, range[1] + 0.008, range[1] + 0.012],
    [0, 1, 1, 0]
  );

  return (
    <motion.div
      aria-hidden="true"
      style={{
        left: origin.cx - baseSize / 2,
        top: origin.cy - baseSize / 2,
        width: baseSize,
        height: baseSize,
        scale,
        rotate,
        opacity,
      }}
      className={`pointer-events-none absolute origin-center will-change-transform ${zClass}`}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
        {isCircle ? (
          <circle cx="50" cy="50" r="50" fill={fill} />
        ) : (
          <path d={path} fill={fill} />
        )}
      </svg>
    </motion.div>
  );
}

interface StageTextProps {
  progress: MotionValue<number>;
  slots: SlotMap;
  isMobile: boolean;
  mode: "l1-dark" | "l2-vermilion" | "l3-dark" | "l4-vermilion" | "l5-final";
}

function ManifestoTypography({ progress, slots, isMobile, mode }: StageTextProps) {
  const isFinal = mode === "l5-final";
  const isDark = mode === "l1-dark" || mode === "l3-dark" || isFinal;

  const baseColor = isDark ? "text-[#F4F1EB]" : "text-[#111013]";
  const accentColor = isDark ? "text-[#FF4D1F]" : "text-[#111013]";
  const hiWord = isDark ? "text-[#FF4D1F]" : "text-[#111013]";

  // Background dimming behind the newest slammed phrase
  const priorOpacityL2 = useTransform(
    progress,
    [0.16, 0.19, 0.37, 0.415],
    [0.2, 0.2, 0.2, 1]
  );
  const priorOpacityL3 = useTransform(
    progress,
    [0.47, 0.5, 0.575, 0.61],
    [0.18, 0.18, 0.42, 1]
  );
  const impactBackdropOpacity = useTransform(
    progress,
    [0.725, 0.755, 0.815, 0.85],
    [1, 0.2, 0.2, 1]
  );

  // Final magic beat: 3 glyphs glow alone on pitch black FIRST, then words snap in around them!
  const finalWordsOpacity = useTransform(progress, [0.922, 0.948], [0, 1]);
  const finalWordsY = useTransform(progress, [0.922, 0.95], [14, 0]);
  const finalGlyphScale = useTransform(
    progress,
    [0.885, 0.915, 0.945],
    [0.5, 1.18, 1]
  );

  // Beat motions
  const iBuild = useSlamBeat(progress, slots.iBuild, isMobile, {
    enter: [0, 0.025],
    dock: [0.055, 0.105],
    bigScale: 2.45,
    tilt: -2.2,
    startVisible: true,
  });

  // Starburst 1 visibly pulses/grows right before Portal #1 explodes!
  const star1Enter = useTransform(progress, [0.095, 0.115, 0.125, 0.14], [0, 1.35, 1.05, 1.38]);
  const star1Rot = useTransform(progress, [0.095, 0.14], [-35, 22]);
  const star1Op = useTransform(progress, [0.095, 0.112], [0, 1]);

  const whatILearn = useSlamBeat(progress, slots.whatILearn, isMobile, {
    enter: [0.18, 0.22],
    dock: [0.245, 0.295],
    bigScale: 1.98,
    tilt: 1.6,
  });

  const ship = useSlamBeat(progress, slots.ship, isMobile, {
    enter: [0.295, 0.325],
    dock: [0.345, 0.388],
    bigScale: 2.75,
    tilt: -2.4,
  });

  const cleanInterfaces = useSlamBeat(progress, slots.cleanInterfaces, isMobile, {
    enter: [0.372, 0.405],
    dock: [0.405, 0.435],
    bigScale: 1.48,
    tilt: 0.9,
  });

  const code = useSlamBeat(progress, slots.code, isMobile, {
    enter: [0.505, 0.535],
    dock: [0.55, 0.588],
    bigScale: 2.35,
    tilt: -2,
    extraOffset: { x: isMobile ? -12 : -76, y: 20 },
  });

  const star2 = useSlamBeat(progress, slots.star2, isMobile, {
    enter: [0.43, 0.45],
    dock: [0.45, 0.47],
    bigScale: 1.5,
    tilt: 25,
  });

  const forHumans = useSlamBeat(progress, slots.forHumans, isMobile, {
    enter: [0.56, 0.588],
    dock: [0.588, 0.612],
    bigScale: 1.5,
    tilt: 1.2,
  });

  const andWord = useSlamBeat(progress, slots.and, isMobile, {
    enter: [0.57, 0.595],
    dock: [0.595, 0.62],
    bigScale: 2.0,
    tilt: -2.4,
    extraOffset: { x: isMobile ? 16 : 94, y: -22 },
  });

  const turn = useSlamBeat(progress, slots.turn, isMobile, {
    enter: [0.665, 0.69],
    dock: [0.69, 0.72],
    bigScale: 1.85,
    tilt: -2,
    extraOffset: { x: isMobile ? -8 : -30, y: 18 },
  });

  const target = useSlamBeat(progress, slots.target, isMobile, {
    enter: [0.59, 0.615],
    dock: [0.615, 0.635],
    bigScale: 1.55,
    tilt: 38,
  });

  const itInto = useSlamBeat(progress, slots.itInto, isMobile, {
    enter: [0.69, 0.715],
    dock: [0.715, 0.74],
    bigScale: 1.65,
    tilt: 1.6,
    extraOffset: { x: isMobile ? 10 : 34, y: -16 },
  });

  const impact = useSlamBeat(progress, slots.impact, isMobile, {
    enter: [0.74, 0.77],
    dock: [0.805, 0.85],
    bigScale: 2.9,
    tilt: -1.6,
  });

  const line12Wrap =
    mode === "l2-vermilion"
      ? { opacity: priorOpacityL2 }
      : mode === "l3-dark"
        ? { opacity: priorOpacityL3 }
        : mode === "l4-vermilion"
          ? { opacity: impactBackdropOpacity }
          : undefined;

  const line3Wrap = mode === "l4-vermilion" ? { opacity: impactBackdropOpacity } : undefined;

  const wordStyle = (m: BeatMotion) =>
    isFinal
      ? { opacity: finalWordsOpacity, y: finalWordsY }
      : { x: m.x, y: m.y, scale: m.scale, rotate: m.rotate, opacity: m.opacity };

  const glyphFinalStyle = isFinal ? { scale: finalGlyphScale } : undefined;
  const cls = "inline-block will-change-transform";
  const lineCls = "flex flex-wrap items-center justify-center gap-x-[0.24em] sm:gap-x-[0.28em]";

  // On L1 Dark only show "I BUILD ✳"
  const onlyL1 = mode === "l1-dark";

  return (
    <div className="relative z-10 mx-auto w-full max-w-[1220px] select-none px-4 text-center sm:px-8">
      <p
        className={`font-display text-[clamp(2rem,5.7vw,5.35rem)] font-bold uppercase leading-[1.06] tracking-[-0.04em] ${baseColor}`}
      >
        {/* Line 1: I BUILD ✳ WHAT I LEARN, */}
        <motion.span style={line12Wrap} className={lineCls}>
          <motion.span style={wordStyle(iBuild)} className={cls}>
            <MaskedPhrase text="I BUILD" progress={progress} range={[0, 0.025]} staticMode />
          </motion.span>
          <motion.span
            style={
              onlyL1
                ? { scale: star1Enter, rotate: star1Rot, opacity: star1Op }
                : glyphFinalStyle
            }
            className={`${cls} ${accentColor}`}
          >
            <StarburstGlyph />
          </motion.span>
          <motion.span
            style={onlyL1 ? { opacity: 0 } : wordStyle(whatILearn)}
            className={`${cls} ${hiWord}`}
          >
            <MaskedPhrase
              text="WHAT I LEARN,"
              progress={progress}
              range={[0.18, 0.24]}
              staticMode={isFinal || onlyL1}
            />
          </motion.span>
        </motion.span>

        {/* Line 2: SHIP CLEAN INTERFACES, */}
        <motion.span
          style={onlyL1 ? { opacity: 0 } : line12Wrap}
          className={`${lineCls} mt-[0.06em]`}
        >
          <motion.span style={wordStyle(ship)} className={`${cls} ${hiWord}`}>
            <MaskedPhrase
              text="SHIP"
              progress={progress}
              range={[0.295, 0.335]}
              staticMode={isFinal || onlyL1}
            />
          </motion.span>
          <motion.span style={wordStyle(cleanInterfaces)} className={cls}>
            <MaskedPhrase
              text="CLEAN INTERFACES,"
              progress={progress}
              range={[0.372, 0.42]}
              staticMode={isFinal || onlyL1}
            />
          </motion.span>
        </motion.span>

        {/* Line 3: CODE ✦ FOR HUMANS, AND */}
        <motion.span
          style={onlyL1 ? { opacity: 0 } : line3Wrap}
          className={`${lineCls} mt-[0.06em]`}
        >
          <motion.span style={wordStyle(code)} className={cls}>
            <MaskedPhrase
              text="CODE"
              progress={progress}
              range={[0.505, 0.545]}
              staticMode={isFinal || onlyL1}
            />
          </motion.span>
          <motion.span
            style={
              isFinal
                ? glyphFinalStyle
                : mode === "l2-vermilion"
                  ? wordStyle(star2)
                  : undefined
            }
            className={`${cls} ${accentColor}`}
          >
            <SparkleGlyph />
          </motion.span>
          <motion.span
            style={
              mode === "l2-vermilion" || onlyL1 ? { opacity: 0 } : wordStyle(forHumans)
            }
            className={cls}
          >
            <MaskedPhrase
              text="FOR HUMANS,"
              progress={progress}
              range={[0.56, 0.598]}
              staticMode={isFinal || onlyL1}
            />
          </motion.span>
          <motion.span
            style={
              mode === "l2-vermilion" || onlyL1 ? { opacity: 0 } : wordStyle(andWord)
            }
            className={cls}
          >
            <MaskedPhrase
              text="AND"
              progress={progress}
              range={[0.57, 0.602]}
              staticMode={isFinal || onlyL1}
            />
          </motion.span>
        </motion.span>

        {/* Line 4: TURN ⊕ IT INTO IMPACT. */}
        <span
          className={`${lineCls} mt-[0.06em] ${onlyL1 || mode === "l2-vermilion" ? "opacity-0" : ""}`}
        >
          <motion.span
            style={mode === "l4-vermilion" ? { opacity: impactBackdropOpacity } : undefined}
            className="inline-flex flex-wrap items-center justify-center gap-x-[0.24em] sm:gap-x-[0.28em]"
          >
            <motion.span
              style={mode === "l3-dark" ? { opacity: 0 } : wordStyle(turn)}
              className={cls}
            >
              <MaskedPhrase
                text="TURN"
                progress={progress}
                range={[0.665, 0.698]}
                staticMode={isFinal || mode === "l3-dark"}
              />
            </motion.span>
            <motion.span
              style={isFinal ? glyphFinalStyle : mode === "l3-dark" ? wordStyle(target) : undefined}
              className={`${cls} ${accentColor}`}
            >
              <CrosshairGlyph />
            </motion.span>
            <motion.span
              style={mode === "l3-dark" ? { opacity: 0 } : wordStyle(itInto)}
              className={cls}
            >
              <MaskedPhrase
                text="IT INTO"
                progress={progress}
                range={[0.69, 0.725]}
                staticMode={isFinal || mode === "l3-dark"}
              />
            </motion.span>
          </motion.span>
          <motion.span
            style={mode === "l3-dark" ? { opacity: 0 } : wordStyle(impact)}
            className={`${cls} ${hiWord}`}
          >
            <MaskedPhrase
              text="IMPACT."
              progress={progress}
              range={[0.74, 0.785]}
              staticMode={isFinal || mode === "l3-dark"}
            />
          </motion.span>
        </span>
      </p>
    </div>
  );
}

/** Static invisible ruler measuring exact (dx, dy) AND absolute stage center (cx, cy) */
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
      <div className="mx-auto w-full max-w-[1220px] px-4 text-center sm:px-8">
        <p className="font-display text-[clamp(2rem,5.7vw,5.35rem)] font-bold uppercase leading-[1.06] tracking-[-0.04em]">
          <span className={lineCls}>
            <span ref={anchorRefs.iBuild} className="inline-block">I BUILD</span>
            <span ref={anchorRefs.star1} className="inline-block"><StarburstGlyph /></span>
            <span ref={anchorRefs.whatILearn} className="inline-block">WHAT I LEARN,</span>
          </span>
          <span className={`${lineCls} mt-[0.06em]`}>
            <span ref={anchorRefs.ship} className="inline-block">SHIP</span>
            <span ref={anchorRefs.cleanInterfaces} className="inline-block">CLEAN INTERFACES,</span>
          </span>
          <span className={`${lineCls} mt-[0.06em]`}>
            <span ref={anchorRefs.code} className="inline-block">CODE</span>
            <span ref={anchorRefs.star2} className="inline-block"><SparkleGlyph /></span>
            <span ref={anchorRefs.forHumans} className="inline-block">FOR HUMANS,</span>
            <span ref={anchorRefs.and} className="inline-block">AND</span>
          </span>
          <span className={`${lineCls} mt-[0.06em]`}>
            <span ref={anchorRefs.turn} className="inline-block">TURN</span>
            <span ref={anchorRefs.target} className="inline-block"><CrosshairGlyph /></span>
            <span ref={anchorRefs.itInto} className="inline-block">IT INTO</span>
            <span ref={anchorRefs.impact} className="inline-block">IMPACT.</span>
          </span>
        </p>
      </div>
    </div>
  );
}

export function KineticStatement() {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const [slots, setSlots] = useState<SlotMap>(ZERO_SLOTS);
  const [stageSize, setStageSize] = useState({ w: 1440, h: 900 });
  const isMobile = stageSize.w < 640;

  const rIBuild = useRef<HTMLSpanElement | null>(null);
  const rStar1 = useRef<HTMLSpanElement | null>(null);
  const rWhatILearn = useRef<HTMLSpanElement | null>(null);
  const rShip = useRef<HTMLSpanElement | null>(null);
  const rCleanInterfaces = useRef<HTMLSpanElement | null>(null);
  const rCode = useRef<HTMLSpanElement | null>(null);
  const rStar2 = useRef<HTMLSpanElement | null>(null);
  const rForHumans = useRef<HTMLSpanElement | null>(null);
  const rAnd = useRef<HTMLSpanElement | null>(null);
  const rTurn = useRef<HTMLSpanElement | null>(null);
  const rTarget = useRef<HTMLSpanElement | null>(null);
  const rItInto = useRef<HTMLSpanElement | null>(null);
  const rImpact = useRef<HTMLSpanElement | null>(null);

  const anchorRefs: Record<BeatId, RefObject<HTMLSpanElement | null>> = useMemo(
    () => ({
      iBuild: rIBuild,
      star1: rStar1,
      whatILearn: rWhatILearn,
      ship: rShip,
      cleanInterfaces: rCleanInterfaces,
      code: rCode,
      star2: rStar2,
      forHumans: rForHumans,
      and: rAnd,
      turn: rTurn,
      target: rTarget,
      itInto: rItInto,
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

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  // Compute mathematically guaranteed portal scales to swallow ALL 4 corners on any screen!
  const cornerDist = (x: number, y: number) =>
    Math.hypot(Math.max(x, stageSize.w - x), Math.max(y, stageSize.h - y));

  const portalBase = 64;
  // 12-pt starburst inner notch radius ≈ 0.66 * (base/2) = 21.1px
  const star1MaxScale = Math.ceil((cornerDist(slots.star1.cx, slots.star1.cy) / 20) * 1.18);
  // 4-pt concave sparkle waist radius ≈ 0.36 * (base/2) = 11.5px
  const star2MaxScale = Math.ceil((cornerDist(slots.star2.cx, slots.star2.cy) / 11.2) * 1.16);
  // 4-quadrant crosshair outer radius = 32px
  const targetMaxScale = Math.ceil((cornerDist(slots.target.cx, slots.target.cy) / 30) * 1.26);
  // Center dot iris radius = 32px
  const irisMaxScale = Math.ceil((Math.hypot(stageSize.w / 2, stageSize.h / 2) / 32) * 1.14);

  // Instant clean layer switches strictly ON TOP of each flooded portal (zero overlap!)
  const showL2 = useTransform(scrollYProgress, [0.172, 0.175, 0.502, 0.506], [0, 1, 1, 0]);
  const showL3 = useTransform(scrollYProgress, [0.494, 0.497, 0.662, 0.666], [0, 1, 1, 0]);
  const showL4 = useTransform(scrollYProgress, [0.654, 0.659, 0.896, 0.9], [0, 1, 1, 0]);
  const showL5 = useTransform(scrollYProgress, [0.89, 0.893], [0, 1]);

  if (reducedMotion) {
    return (
      <section className="flex min-h-[75svh] items-center justify-center bg-[#111013] px-5 py-24">
        <div className="mx-auto max-w-[1220px] text-center">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#9E978E]">
            Principle
          </p>
          <p className="font-display text-[clamp(2rem,5.7vw,5.35rem)] font-bold uppercase leading-[1.06] tracking-[-0.04em] text-[#F4F1EB]">
            I BUILD <span className="text-[#FF4D1F]"><StarburstGlyph /></span>{" "}
            <span className="text-[#FF4D1F]">WHAT I LEARN,</span>
            <br />
            <span className="text-[#FF4D1F]">SHIP</span> CLEAN INTERFACES,
            <br />
            CODE <span className="text-[#FF4D1F]"><SparkleGlyph /></span> FOR HUMANS, AND
            <br />
            TURN <span className="text-[#FF4D1F]"><CrosshairGlyph /></span> IT INTO{" "}
            <span className="text-[#FF4D1F]">IMPACT.</span>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={wrapperRef}
      aria-label="Engineering manifesto"
      className="relative h-[580vh] bg-[#111013]"
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-[#111013]"
      >
        {/* Static invisible anchor ruler for exact FLIP slot & portal coordinates */}
        <MeasureLayer anchorRefs={anchorRefs} />

        <h2 className="sr-only">
          I build what I learn, ship clean interfaces, code for humans, and turn it into impact.
        </h2>

        {/* ============================================================
            STAGE 1 (z-1): Dark #111013 — "I BUILD ✳" + Retro PC & `</>` tag
           ============================================================ */}
        <div className="absolute inset-0 z-[1] flex items-center justify-center bg-[#111013]">
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <BeatSticker
              progress={scrollYProgress}
              appear={[0.0, 0.032]}
              exit={[0.125, 0.165]}
              from={{ x: -30, y: 60 }}
              to={{ x: 24, y: -40 }}
              rot={[-12, 8]}
              className="bottom-[8%] left-[5%] w-[134px] lg:w-[172px]"
            >
              <StickerRetroPC3D />
            </BeatSticker>

            <BeatSticker
              progress={scrollYProgress}
              appear={[0.0, 0.036]}
              exit={[0.125, 0.165]}
              from={{ x: 30, y: 30 }}
              to={{ x: -18, y: -50 }}
              rot={[14, -10]}
              className="right-[6%] top-[16%] w-[108px] lg:w-[138px]"
            >
              <StickerCodeTag3D />
            </BeatSticker>
          </div>

          <ManifestoTypography
            progress={scrollYProgress}
            slots={slots}
            isMobile={isMobile}
            mode="l1-dark"
          />
        </div>

        {/* PORTAL #1 (z-2): The actual 12-pt Starburst ✳ explodes Vermilion #FF4D1F */}
        <GlyphPortal
          progress={scrollYProgress}
          range={[0.135, 0.176]}
          origin={slots.star1}
          maxScale={star1MaxScale}
          baseSize={portalBase}
          path={STARBURST_PATH}
          fill="#FF4D1F"
          rotateRange={[0, 28]}
          zClass="z-[2]"
        />

        {/* ============================================================
            STAGE 2 (z-3): Solid Vermilion #FF4D1F — Sparkle, Cursor, Bolt, Mug
           ============================================================ */}
        <motion.div
          style={{ opacity: showL2 }}
          className="absolute inset-0 z-[3] flex items-center justify-center bg-[#FF4D1F]"
        >
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <BeatSticker
              progress={scrollYProgress}
              appear={[0.175, 0.21]}
              exit={[0.38, 0.425]}
              from={{ x: -20, y: 45 }}
              to={{ x: 26, y: -48 }}
              rot={[-26, 18]}
              className="left-[7%] top-[14%] w-[78px] lg:w-[100px]"
            >
              <StickerSparkle3D invert />
            </BeatSticker>

            <BeatSticker
              progress={scrollYProgress}
              appear={[0.185, 0.225]}
              exit={[0.35, 0.39]}
              from={{ x: 60, y: 110 }}
              to={{ x: -40, y: -85 }}
              rot={[18, -14]}
              scalePeak={1.2}
              className="bottom-[6%] right-[6%] w-[98px] lg:w-[134px]"
            >
              <StickerCursor3D invert />
            </BeatSticker>

            <BeatSticker
              progress={scrollYProgress}
              appear={[0.295, 0.33]}
              exit={[0.415, 0.45]}
              from={{ x: -30, y: 120 }}
              to={{ x: 24, y: -110 }}
              rot={[-16, 10]}
              scalePeak={1.22}
              className="bottom-[8%] left-[7%] w-[86px] lg:w-[118px]"
            >
              <StickerLightning3D invert />
            </BeatSticker>

            {/* 3D Coffee Mug popping bottom-right during CLEAN INTERFACES, (t=11.29s!) */}
            <BeatSticker
              progress={scrollYProgress}
              appear={[0.365, 0.4]}
              exit={[0.445, 0.475]}
              from={{ x: 40, y: 95 }}
              to={{ x: -24, y: -45 }}
              rot={[14, -8]}
              scalePeak={1.18}
              className="bottom-[7%] right-[7%] w-[86px] lg:w-[108px]"
            >
              <StickerCoffee3D />
            </BeatSticker>
          </div>

          <ManifestoTypography
            progress={scrollYProgress}
            slots={slots}
            isMobile={isMobile}
            mode="l2-vermilion"
          />
        </motion.div>

        {/* PORTAL #2 (z-4): The actual 4-pt concave Sparkle ✦ explodes Obsidian #111013 */}
        <GlyphPortal
          progress={scrollYProgress}
          range={[0.455, 0.498]}
          origin={slots.star2}
          maxScale={star2MaxScale}
          baseSize={portalBase}
          path={SPARKLE_PATH}
          fill="#111013"
          rotateRange={[0, 10]}
          zClass="z-[4]"
        />

        {/* ============================================================
            STAGE 3 (z-5): Solid Dark #111013 — Cursor & Sparkle + CODE / AND
           ============================================================ */}
        <motion.div
          style={{ opacity: showL3 }}
          className="absolute inset-0 z-[5] flex items-center justify-center bg-[#111013]"
        >
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <BeatSticker
              progress={scrollYProgress}
              appear={[0.5, 0.535]}
              exit={[0.615, 0.645]}
              from={{ x: -45, y: 105 }}
              to={{ x: 32, y: -85 }}
              rot={[-20, 12]}
              scalePeak={1.22}
              className="bottom-[7%] left-[8%] w-[96px] lg:w-[132px]"
            >
              <StickerCursor3D />
            </BeatSticker>

            <BeatSticker
              progress={scrollYProgress}
              appear={[0.505, 0.545]}
              exit={[0.62, 0.65]}
              from={{ x: 35, y: 40 }}
              to={{ x: -28, y: -55 }}
              rot={[22, -16]}
              className="right-[7%] top-[15%] w-[84px] lg:w-[106px]"
            >
              <StickerSparkle3D />
            </BeatSticker>
          </div>

          <ManifestoTypography
            progress={scrollYProgress}
            slots={slots}
            isMobile={isMobile}
            mode="l3-dark"
          />
        </motion.div>

        {/* PORTAL #3 (z-6): The actual 4-quadrant Crosshair ⊕ SPINS & explodes Vermilion #FF4D1F! */}
        <GlyphPortal
          progress={scrollYProgress}
          range={[0.625, 0.658]}
          origin={slots.target}
          maxScale={targetMaxScale}
          baseSize={portalBase}
          path={CROSSHAIR_PATH}
          fill="#FF4D1F"
          rotateRange={[0, 118]}
          zClass="z-[6]"
        />

        {/* ============================================================
            STAGE 4 (z-7): Solid Vermilion #FF4D1F — ESP32 Chip, Bolt, Sparkle + IMPACT.
           ============================================================ */}
        <motion.div
          style={{ opacity: showL4 }}
          className="absolute inset-0 z-[7] flex items-center justify-center bg-[#FF4D1F]"
        >
          <div className="pointer-events-none absolute inset-0 hidden sm:block">
            <BeatSticker
              progress={scrollYProgress}
              appear={[0.665, 0.7]}
              exit={[0.74, 0.775]}
              from={{ x: 45, y: 85 }}
              to={{ x: -28, y: -52 }}
              rot={[16, -12]}
              scalePeak={1.18}
              className="bottom-[9%] right-[7%] w-[112px] lg:w-[146px]"
            >
              <StickerMicrochip3D />
            </BeatSticker>

            <BeatSticker
              progress={scrollYProgress}
              appear={[0.735, 0.77]}
              exit={[0.85, 0.88]}
              from={{ x: -35, y: -55 }}
              to={{ x: 24, y: 42 }}
              rot={[-18, 12]}
              scalePeak={1.24}
              className="left-[7%] top-[14%] w-[86px] lg:w-[116px]"
            >
              <StickerLightning3D invert />
            </BeatSticker>

            <BeatSticker
              progress={scrollYProgress}
              appear={[0.74, 0.775]}
              exit={[0.855, 0.885]}
              from={{ x: 38, y: 58 }}
              to={{ x: -22, y: -48 }}
              rot={[-24, 24]}
              scalePeak={1.22}
              className="bottom-[11%] right-[8%] w-[82px] lg:w-[106px]"
            >
              <StickerSparkle3D invert />
            </BeatSticker>
          </div>

          <ManifestoTypography
            progress={scrollYProgress}
            slots={slots}
            isMobile={isMobile}
            mode="l4-vermilion"
          />
        </motion.div>

        {/* PORTAL #4 (z-8): Solid Obsidian dot iris expanding straight from center (50%, 50%)! */}
        <GlyphPortal
          progress={scrollYProgress}
          range={[0.858, 0.892]}
          origin={{ cx: stageSize.w / 2, cy: stageSize.h / 2 }}
          maxScale={irisMaxScale}
          baseSize={portalBase}
          isCircle
          fill="#111013"
          zClass="z-[8]"
        />

        {/* ============================================================
            STAGE 5 (z-9): Finale Dark #111013 — 3 Glowing Glyphs Hold → Full Text Snaps In!
           ============================================================ */}
        <motion.div
          style={{ opacity: showL5 }}
          className="absolute inset-0 z-[9] flex items-center justify-center bg-[#111013]"
        >
          <div className="relative w-full">
            <motion.p
              style={{ opacity: useTransform(scrollYProgress, [0.928, 0.955], [0, 1]) }}
              className="pointer-events-none absolute inset-x-0 -top-10 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-[#9E978E] sm:-top-12"
            >
              Principle
            </motion.p>
            <ManifestoTypography
              progress={scrollYProgress}
              slots={slots}
              isMobile={isMobile}
              mode="l5-final"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
