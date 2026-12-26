"use client";

import { useEffect, useRef, useState } from "react";

type Mood =
  | "normal"
  | "surprised"
  | "hearts"
  | "stars"
  | "angry"
  | "wink"
  | "cool"
  | "sleepy"
  | "money"
  | "glitch"
  | "dizzy";

const CLICK_CYCLE: Exclude<Mood, "normal">[] = [
  "surprised",
  "hearts",
  "stars",
  "cool",
  "wink",
  "money",
  "angry",
  "sleepy",
  "glitch",
  "dizzy",
];

const MOOD_BADGE: Record<Exclude<Mood, "normal">, string> = {
  surprised: "WHOA!",
  hearts: "LOVED!",
  stars: "SHINY!",
  cool: "COOL B)",
  wink: "HEHE ;)",
  money: "$$$!",
  angry: "HEY! >:(",
  sleepy: "ZZZ...",
  glitch: "404!",
  dizzy: "@__@ DIZZY!",
};

interface GooglyEyesProps {
  /** Compact mode sits cleanly inside section headers; lg sits proudly in the Footer */
  size?: "sm" | "lg";
  className?: string;
}

/**
 * Chunky Expressive Cursor-Tracking Googly Eyes Mascot
 * - Smoothly tracks mouse/touch anywhere on the page (pure DOM refs, 0 re-renders/frame)
 * - Natural random blinking + occasional double-blink
 * - Click cycles through 6 animated reactions with squash-stretch pop & comic burst rays:
 *   WHOA! -> Hearts -> Spinning Stars -> Cheeky Wink -> Shaking Angry -> Hypno Dizzy!
 * - Spinning cursor in circles still auto-triggers Dizzy spirals
 * - Auto-pauses rAF via IntersectionObserver when scrolled offscreen
 */
export function GooglyEyes({ size = "lg", className = "" }: GooglyEyesProps) {
  const rootRef = useRef<HTMLButtonElement>(null);
  const leftPupilRef = useRef<HTMLDivElement>(null);
  const rightPupilRef = useRef<HTMLDivElement>(null);
  const leftLidRef = useRef<HTMLDivElement>(null);
  const rightLidRef = useRef<HTMLDivElement>(null);

  const visibleRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0, hasMoved: false });
  const pupilPosRef = useRef({ lx: 0, ly: 0, rx: 0, ry: 0 });
  const moodRef = useRef<Mood>("normal");
  const cycleIdxRef = useRef(0);

  // Fast-click & spin tracking
  const lastAngleRef = useRef<number | null>(null);
  const spinAccumRef = useRef(0);
  const lastSpinTsRef = useRef(0);
  const moodTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mood, setMood] = useState<Mood>("normal");
  const [burstKey, setBurstKey] = useState(0);

  const dims =
    size === "lg"
      ? {
          eyeW: "w-[74px] sm:w-[92px]",
          eyeH: "h-[84px] sm:h-[104px]",
          pupil: "w-[30px] h-[30px] sm:w-[36px] sm:h-[36px]",
          maxOffsetX: 20,
          maxOffsetY: 24,
          gap: "gap-2.5 sm:gap-3.5",
        }
      : {
          eyeW: "w-[44px]",
          eyeH: "h-[50px]",
          pupil: "w-[18px] h-[18px]",
          maxOffsetX: 11,
          maxOffsetY: 13,
          gap: "gap-1.5",
        };

  const triggerMood = (next: Mood, durationMs: number) => {
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    moodRef.current = next;
    setMood(next);
    if (next !== "normal") {
      setBurstKey((k) => k + 1);
    }
    moodTimerRef.current = setTimeout(() => {
      moodRef.current = "normal";
      setMood("normal");
    }, durationMs);
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let rafId = 0;
    let blinkTimeout: ReturnType<typeof setTimeout> | null = null;
    let alive = true;

    // 1. Natural random blink scheduler (skips while in a click reaction)
    const scheduleBlink = () => {
      if (!alive) return;
      const delay = 2600 + Math.random() * 3400;
      blinkTimeout = setTimeout(() => {
        if (!alive) return;
        if (visibleRef.current && moodRef.current === "normal") {
          const doBlink = (after?: () => void) => {
            if (moodRef.current !== "normal") return;
            if (leftLidRef.current) leftLidRef.current.style.transform = "scaleY(1)";
            if (rightLidRef.current) rightLidRef.current.style.transform = "scaleY(1)";
            setTimeout(() => {
              if (moodRef.current !== "normal") return;
              if (leftLidRef.current) leftLidRef.current.style.transform = "scaleY(0)";
              if (rightLidRef.current) rightLidRef.current.style.transform = "scaleY(0)";
              after?.();
            }, 130);
          };

          if (Math.random() < 0.24) {
            doBlink(() => setTimeout(() => doBlink(), 110));
          } else {
            doBlink();
          }
        }
        scheduleBlink();
      }, delay);
    };
    scheduleBlink();

    // 2. Smooth 60fps pupil gaze loop (sleeps when offscreen)
    const tick = () => {
      if (!visibleRef.current) {
        rafId = 0;
        return;
      }

      const m = moodRef.current;
      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      let targetX = 0;
      let targetY = 0;

      if (pointerRef.current.hasMoved && m !== "dizzy" && m !== "hearts" && m !== "stars") {
        const dx = pointerRef.current.x - cx;
        const dy = pointerRef.current.y - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > 1) {
          const reach = Math.min(1, dist / 240);
          targetX = (dx / dist) * dims.maxOffsetX * reach;
          targetY = (dy / dist) * dims.maxOffsetY * reach;
        }
      }

      const p = pupilPosRef.current;
      const ease = m === "surprised" || m === "angry" ? 0.28 : 0.16;
      p.lx += (targetX - p.lx) * ease;
      p.ly += (targetY - p.ly) * ease;
      p.rx += (targetX - p.rx) * ease;
      p.ry += (targetY - p.ry) * ease;

      // Subtle angry / glitch jitter
      const jitterX =
        m === "angry"
          ? (Math.random() - 0.5) * 4.5
          : m === "glitch"
          ? (Math.random() - 0.5) * 9
          : 0;
      const jitterY =
        m === "angry"
          ? (Math.random() - 0.5) * 3.5
          : m === "glitch"
          ? (Math.random() - 0.5) * 6
          : 0;

      const scaleStr =
        m === "surprised"
          ? " scale(0.56)"
          : m === "hearts" || m === "stars" || m === "money"
          ? " scale(1.22)"
          : m === "sleepy"
          ? " scale(0.88)"
          : " scale(1)";

      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate3d(${(p.lx + jitterX).toFixed(
          1
        )}px, ${(p.ly + jitterY).toFixed(1)}px, 0)${scaleStr}`;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate3d(${(p.rx - jitterX).toFixed(
          1
        )}px, ${(p.ry + jitterY).toFixed(1)}px, 0)${scaleStr}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId && visibleRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // 3. Global pointer tracking + circle-spin dizzy detector
    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.hasMoved = true;

      if (!visibleRef.current) return;

      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const now = performance.now();

      if (now - lastSpinTsRef.current > 360) {
        spinAccumRef.current *= 0.35;
        lastAngleRef.current = angle;
      } else if (lastAngleRef.current !== null) {
        let delta = angle - lastAngleRef.current;
        if (delta > Math.PI) delta -= Math.PI * 2;
        if (delta < -Math.PI) delta += Math.PI * 2;

        if (Math.abs(delta) > 0.04 && Math.abs(delta) < 1.2) {
          spinAccumRef.current += delta;
          if (
            Math.abs(spinAccumRef.current) > Math.PI * 3.1 &&
            moodRef.current !== "dizzy"
          ) {
            spinAccumRef.current = 0;
            triggerMood("dizzy", 2600);
          }
        }
      }
      lastAngleRef.current = angle;
      lastSpinTsRef.current = now;
    };

    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? false;
        if (visibleRef.current) ensureLoop();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(root);

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      alive = false;
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (blinkTimeout) clearTimeout(blinkTimeout);
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [dims.maxOffsetX, dims.maxOffsetY]);

  // Sync eyelid visuals whenever wink / sleepy mood toggles
  useEffect(() => {
    if (leftLidRef.current) {
      leftLidRef.current.style.transform =
        mood === "wink"
          ? "scaleY(0.92)"
          : mood === "sleepy"
          ? "scaleY(0.54)"
          : "scaleY(0)";
    }
    if (rightLidRef.current && mood !== "normal") {
      rightLidRef.current.style.transform =
        mood === "sleepy" ? "scaleY(0.54)" : "scaleY(0)";
    }
  }, [mood]);

  const handlePoke = () => {
    const next = CLICK_CYCLE[cycleIdxRef.current % CLICK_CYCLE.length];
    cycleIdxRef.current += 1;
    triggerMood(next, next === "dizzy" ? 2500 : 1900);
  };

  const renderPupilInner = () => {
    if (mood === "dizzy") {
      return (
        <svg
          viewBox="0 0 40 40"
          className="h-full w-full animate-spin"
          style={{ animationDuration: "0.7s" }}
          aria-hidden="true"
        >
          <circle cx="20" cy="20" r="19" fill="var(--acc)" />
          <path
            d="M20 20 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -10 0 a9 9 0 1 1 18 0 a13 13 0 1 1 -26 0"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      );
    }

    if (mood === "hearts") {
      return (
        <svg
          viewBox="0 0 40 40"
          className="h-full w-full animate-bounce"
          style={{ animationDuration: "0.55s" }}
          aria-hidden="true"
        >
          <path
            d="M20 35 C20 35 4 24 4 13.5 C4 8 8.2 4.5 13 4.5 C16.3 4.5 18.7 6.3 20 8.8 C21.3 6.3 23.7 4.5 27 4.5 C31.8 4.5 36 8 36 13.5 C36 24 20 35 20 35 Z"
            fill="#FF5A36"
            stroke="var(--ink)"
            strokeWidth="2.6"
          />
          <circle cx="13" cy="12" r="2.6" fill="#FFFFFF" opacity="0.75" />
        </svg>
      );
    }

    if (mood === "stars") {
      return (
        <svg
          viewBox="0 0 40 40"
          className="h-full w-full animate-spin"
          style={{ animationDuration: "1.6s" }}
          aria-hidden="true"
        >
          <path
            d="M20 2 L24.2 13.2 L35.5 9.5 L28.5 19.5 L38 25 L26.5 26.5 L25 38 L18.5 28.5 L8 34 L12.5 22.5 L2 18 L13.5 15 L12 4 L19.5 12 Z"
            fill="var(--acc)"
            stroke="var(--ink)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (mood === "money") {
      return (
        <span className="flex h-full w-full animate-bounce items-center justify-center rounded-full bg-acc font-display text-[1.15em] font-black leading-none text-acc-fg ring-2 ring-ink">
          $
        </span>
      );
    }

    if (mood === "glitch") {
      return (
        <span className="relative flex h-full w-full items-center justify-center rounded-sm bg-ink">
          <span className="absolute -left-1 h-2/3 w-2/3 rounded-sm bg-[#38BDF8]/80 mix-blend-screen" />
          <span className="absolute -right-1 h-2/3 w-2/3 rounded-sm bg-[#FF5A36]/80 mix-blend-screen" />
          <span className="relative font-mono text-[9px] font-bold text-acc">!</span>
        </span>
      );
    }

    return (
      <div className="relative h-full w-full rounded-full bg-ink">
        <span className="absolute right-[18%] top-[16%] h-[28%] w-[28%] rounded-full bg-paper" />
        <span
          className={`absolute bottom-[20%] left-[22%] h-[12%] w-[12%] rounded-full ${
            mood === "angry" ? "bg-[#FF5A36]" : "bg-acc"
          }`}
        />
      </div>
    );
  };

  const reactionClass =
    mood === "surprised"
      ? "-translate-y-2.5 scale-[1.09]"
      : mood === "hearts"
      ? "-translate-y-1.5 scale-[1.06]"
      : mood === "stars" || mood === "money"
      ? "-translate-y-2 scale-[1.08]"
      : mood === "cool"
      ? "-translate-y-1 rotate-1 scale-[1.05]"
      : mood === "sleepy"
      ? "translate-y-1 scale-[0.98]"
      : mood === "wink"
      ? "-rotate-6 scale-[1.05]"
      : mood === "angry"
      ? "rotate-3 scale-[1.04]"
      : mood === "glitch"
      ? "skew-x-6 scale-[1.05]"
      : mood === "dizzy"
      ? "animate-pulse scale-[1.03]"
      : "hover:scale-[1.04]";

  const isLg = size === "lg";

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={handlePoke}
      aria-label="Playful cursor-tracking eyes mascot. Click to cycle funny reactions or spin cursor around it."
      className={`group relative inline-flex select-none items-center ${dims.gap} cursor-pointer transition-transform duration-200 active:scale-x-[1.15] active:scale-y-[0.86] focus:outline-none ${reactionClass} ${className}`}
    >
      {/* Inline Keyframes for Comic Pop Particles */}
      <style>{`
        @keyframes eye-pop-ray {
          0% { transform: rotate(var(--r)) translateY(-55%) scale(0.3); opacity: 1; }
          100% { transform: rotate(var(--r)) translateY(-160%) scale(1.1); opacity: 0; }
        }
        @keyframes eye-float-up {
          0% { transform: translate(-50%, 6px) scale(0.6); opacity: 0; }
          25% { opacity: 1; }
          100% { transform: translate(-50%, -30px) scale(1.15); opacity: 0; }
        }
      `}</style>

      {/* Comic Radial Burst Rays on Every Click */}
      {burstKey > 0 && (
        <span
          key={burstKey}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {[0, 55, 115, 180, 245, 305].map((deg) => (
            <span
              key={deg}
              style={
                {
                  "--r": `${deg}deg`,
                  animation: "eye-pop-ray 0.52s cubic-bezier(0.16,1,0.3,1) forwards",
                } as React.CSSProperties
              }
              className={`absolute rounded-full ${
                mood === "hearts" || mood === "angry" ? "bg-[#FF5A36]" : "bg-acc"
              } ${isLg ? "h-5 w-2" : "h-3 w-1.5"}`}
            />
          ))}
        </span>
      )}

      {/* Floating Comic Badge */}
      {mood !== "normal" && (
        <span
          key={`${mood}-${burstKey}`}
          style={{ animation: "eye-float-up 1.1s ease-out forwards" }}
          className={`pointer-events-none absolute -top-6 left-1/2 whitespace-nowrap rounded-full border-2 border-ink px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] shadow-[0_3px_0_0_var(--ink)] ${
            mood === "hearts" || mood === "angry"
              ? "bg-[#FF5A36] text-paper"
              : "bg-acc text-acc-fg"
          }`}
        >
          {MOOD_BADGE[mood]}
        </span>
      )}

      {/* Cool Pixel Sunglasses Drop-In */}
      {mood === "cool" && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 z-30 flex items-center justify-center ${
            isLg ? "top-5 sm:top-6" : "top-2.5"
          }`}
        >
          <span
            className={`relative rounded-b-xl border-2 border-paper/40 bg-ink shadow-[0_6px_0_0_var(--acc)] ${
              isLg ? "h-10 w-[80px] sm:h-12 sm:w-[96px]" : "h-6 w-[48px]"
            }`}
          >
            <span className="absolute left-2 top-1.5 h-[65%] w-2 -rotate-12 rounded-full bg-white/30" />
          </span>
          <span className={`bg-ink ${isLg ? "h-2.5 w-3.5" : "h-1.5 w-2"}`} />
          <span
            className={`relative rounded-b-xl border-2 border-paper/40 bg-ink shadow-[0_6px_0_0_var(--acc)] ${
              isLg ? "h-10 w-[80px] sm:h-12 sm:w-[96px]" : "h-6 w-[48px]"
            }`}
          >
            <span className="absolute left-2 top-1.5 h-[65%] w-2 -rotate-12 rounded-full bg-white/30" />
          </span>
        </span>
      )}

      {/* Angry Slamming Eyebrows */}
      {mood === "angry" && (
        <>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-2 left-1 z-20 rounded-full bg-ink shadow-[0_2px_0_0_var(--acc)] ${
              isLg ? "h-3.5 w-16 rotate-[18deg]" : "h-2 w-9 rotate-[18deg]"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute -top-2 right-1 z-20 rounded-full bg-ink shadow-[0_2px_0_0_var(--acc)] ${
              isLg ? "h-3.5 w-16 -rotate-[18deg]" : "h-2 w-9 -rotate-[18deg]"
            }`}
          />
        </>
      )}

      {[leftPupilRef, rightPupilRef].map((pRef, idx) => (
        <span
          key={idx}
          className={`relative flex items-center justify-center overflow-hidden rounded-[999px] border-[3px] border-ink bg-paper shadow-[0_6px_0_0_var(--acc)] transition-transform duration-150 ${
            dims.eyeW
          } ${dims.eyeH} ${
            mood === "surprised"
              ? "scale-[1.1]"
              : mood === "angry"
              ? "shadow-[0_6px_0_0_#FF5A36]"
              : ""
          }`}
        >
          <span
            ref={pRef}
            className={`block will-change-transform transition-transform duration-75 ${dims.pupil}`}
          >
            {renderPupilInner()}
          </span>

          {/* Cute Rosy Blush on Heart Mood */}
          {mood === "hearts" && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[12%] h-[20%] w-[52%] rounded-full bg-[#FF5A36]/35 blur-[2px]"
            />
          )}

          {/* Eyelid Blink / Wink Curtain */}
          <span
            ref={idx === 0 ? leftLidRef : rightLidRef}
            aria-hidden="true"
            style={{ transform: "scaleY(0)", transformOrigin: "top center" }}
            className={`pointer-events-none absolute inset-0 bg-ink transition-transform duration-100 ease-in-out ${
              mood === "wink" && idx === 0
                ? "flex items-end justify-center pb-2"
                : ""
            }`}
          >
            {mood === "wink" && idx === 0 && (
              <span
                className={`block rounded-full bg-acc ${
                  isLg ? "h-1.5 w-8" : "h-1 w-4"
                }`}
              />
            )}
          </span>
        </span>
      ))}
    </button>
  );
}
