"use client";

import { useEffect, useRef, useState } from "react";

type Mood = "normal" | "blink" | "surprised" | "dizzy";

interface GooglyEyesProps {
  /** Compact mode sits cleanly inside section headers; lg sits proudly in the Footer */
  size?: "sm" | "lg";
  className?: string;
}

/**
 * Chunky Expressive Cursor-Tracking Googly Eyes Mascot
 * - Smoothly tracks mouse/touch anywhere on the page (pure DOM refs, 0 re-renders/frame)
 * - Natural random blinking + occasional double-blink
 * - Surprised reaction (wide eyes + tiny pupils + pop!) when clicking fast or poking the eyes
 * - Dizzy spiral reaction when spinning the mouse/finger in circles!
 * - Auto-pauses rAF via IntersectionObserver when scrolled offscreen.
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

  // Fast-click & spin tracking
  const clickTimesRef = useRef<number[]>([]);
  const lastAngleRef = useRef<number | null>(null);
  const spinAccumRef = useRef(0);
  const lastSpinTsRef = useRef(0);
  const moodTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mood, setMood] = useState<Mood>("normal");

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

    // 1. Natural random blink scheduler (with occasional double blink)
    const scheduleBlink = () => {
      if (!alive) return;
      const delay = 2600 + Math.random() * 3400;
      blinkTimeout = setTimeout(() => {
        if (!alive) return;
        if (visibleRef.current && moodRef.current === "normal") {
          const doBlink = (after?: () => void) => {
            if (leftLidRef.current) leftLidRef.current.style.transform = "scaleY(1)";
            if (rightLidRef.current) rightLidRef.current.style.transform = "scaleY(1)";
            setTimeout(() => {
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

      const rect = root.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      let targetX = 0;
      let targetY = 0;

      if (pointerRef.current.hasMoved && moodRef.current !== "dizzy") {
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
      const ease = moodRef.current === "surprised" ? 0.28 : 0.16;
      p.lx += (targetX - p.lx) * ease;
      p.ly += (targetY - p.ly) * ease;
      p.rx += (targetX - p.rx) * ease;
      p.ry += (targetY - p.ry) * ease;

      const scaleStr =
        moodRef.current === "surprised" ? " scale(0.58)" : " scale(1)";

      if (leftPupilRef.current) {
        leftPupilRef.current.style.transform = `translate3d(${p.lx.toFixed(1)}px, ${p.ly.toFixed(1)}px, 0)${scaleStr}`;
      }
      if (rightPupilRef.current) {
        rightPupilRef.current.style.transform = `translate3d(${p.rx.toFixed(1)}px, ${p.ry.toFixed(1)}px, 0)${scaleStr}`;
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

        // Only count meaningful curved pointer movement around viewport/eyes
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

    // 4. Global rapid-click surprise reaction
    const onPointerDown = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.hasMoved = true;

      if (!visibleRef.current) return;
      const now = performance.now();
      clickTimesRef.current = clickTimesRef.current.filter((t) => now - t < 480);
      clickTimesRef.current.push(now);
      if (clickTimesRef.current.length >= 2 && moodRef.current !== "dizzy") {
        triggerMood("surprised", 1100);
      }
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
    window.addEventListener("pointerdown", onPointerDown, { passive: true });

    return () => {
      alive = false;
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
      if (blinkTimeout) clearTimeout(blinkTimeout);
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [dims.maxOffsetX, dims.maxOffsetY]);

  const handlePoke = () => {
    if (mood === "dizzy") {
      triggerMood("normal", 10);
      return;
    }
    triggerMood("surprised", 1200);
  };

  const renderPupilInner = () =>
    mood === "dizzy" ? (
      <svg
        viewBox="0 0 40 40"
        className="h-full w-full animate-spin"
        style={{ animationDuration: "0.75s" }}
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
    ) : (
      <div className="relative h-full w-full rounded-full bg-ink">
        <span className="absolute right-[18%] top-[16%] h-[28%] w-[28%] rounded-full bg-paper" />
        <span className="absolute bottom-[20%] left-[22%] h-[12%] w-[12%] rounded-full bg-acc" />
      </div>
    );

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={handlePoke}
      aria-label="Playful cursor-tracking eyes mascot. Click to poke or spin cursor around it."
      className={`group relative inline-flex select-none items-center ${dims.gap} cursor-pointer transition-transform duration-200 focus:outline-none ${
        mood === "surprised"
          ? "-translate-y-2 scale-[1.06]"
          : mood === "dizzy"
          ? "animate-pulse"
          : "hover:scale-[1.03]"
      } ${className}`}
    >
      {/* Cheeky Reaction Comic Bubble */}
      {mood === "surprised" && (
        <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-acc px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-acc-fg shadow-[0_3px_0_0_var(--ink)]">
          WHOA!
        </span>
      )}
      {mood === "dizzy" && (
        <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-acc px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-acc-fg shadow-[0_3px_0_0_var(--ink)]">
          @__@ DIZZY!
        </span>
      )}

      {[leftPupilRef, rightPupilRef].map((pRef, idx) => (
        <span
          key={idx}
          className={`relative flex items-center justify-center overflow-hidden rounded-[999px] border-[3px] border-ink bg-paper shadow-[0_6px_0_0_var(--acc)] transition-transform duration-150 ${
            dims.eyeW
          } ${dims.eyeH} ${mood === "surprised" ? "scale-[1.08]" : ""}`}
        >
          <span
            ref={pRef}
            className={`block will-change-transform transition-transform duration-75 ${dims.pupil}`}
          >
            {renderPupilInner()}
          </span>

          {/* Eyelid Blink Curtain */}
          <span
            ref={idx === 0 ? leftLidRef : rightLidRef}
            aria-hidden="true"
            style={{ transform: "scaleY(0)", transformOrigin: "top center" }}
            className="pointer-events-none absolute inset-0 bg-ink transition-transform duration-100 ease-in-out"
          />
        </span>
      ))}
    </button>
  );
}
