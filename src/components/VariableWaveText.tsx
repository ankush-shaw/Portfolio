"use client";

import { useEffect, useRef } from "react";

interface VariableWaveTextProps {
  text: string;
  className?: string;
  minWeight?: number;
  maxWeight?: number;
  baseWeight?: number;
  sigmaRatio?: number;
  fitWidth?: boolean;
}

/**
 * Gaussian variable-font weight piano wave (60fps auto-sleeping edition!)
 * - Caches letter X centers (ZERO getBoundingClientRect() thrashing inside rAF!)
 * - Auto-sleeps rAF completely when pointer leaves and weights settle
 * - Only writes fontVariationSettings when weight changes meaningfully (> 0.4)
 */
export function VariableWaveText({
  text,
  className = "",
  minWeight = 180,
  maxWeight = 900,
  baseWeight = 700,
  sigmaRatio = 0.14,
  fitWidth = false,
}: VariableWaveTextProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerX = useRef<number | null>(null);
  const weights = useRef<number[]>([]);
  const centers = useRef<number[]>([]);
  const sigmaRef = useRef(126);
  const startLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const chars = Array.from(text);
    weights.current = chars.map(() => baseWeight);

    const cacheCenters = () => {
      sigmaRef.current = (outer.getBoundingClientRect().width || 900) * sigmaRatio;
      centers.current = letterRefs.current.map((el) => {
        if (!el) return 0;
        const rect = el.getBoundingClientRect();
        return rect.left + rect.width / 2;
      });
    };

    const fit = () => {
      if (fitWidth && outer && inner) {
        inner.style.fontSize = "100px";
        const measured = inner.scrollWidth;
        if (measured > 0) {
          const target = (outer.clientWidth * 0.97 * 100) / measured;
          inner.style.fontSize = `${Math.floor(target)}px`;
        }
      }
      // Only refresh letter centers on hover (pointerX !== null) to avoid forced reflows on initial load
      if (pointerX.current !== null) cacheCenters();
    };

    if (fitWidth) {
      fit();
      document.fonts?.ready.then(fit);
    }
    const ro = new ResizeObserver(() => {
      if (fitWidth || pointerX.current !== null) fit();
    });
    ro.observe(outer);

    let rafId = 0;
    const animate = () => {
      const px = pointerX.current;
      const sigma = sigmaRef.current || 126;
      const twoSigmaSq = 2 * sigma * sigma;
      let anyMoving = px !== null;

      letterRefs.current.forEach((el, idx) => {
        if (!el) return;
        let target = baseWeight;
        if (px !== null) {
          const d = Math.abs(px - (centers.current[idx] ?? 0));
          const falloff = Math.exp(-(d * d) / twoSigmaSq);
          target = minWeight + (maxWeight - minWeight) * falloff;
        }
        const curr = weights.current[idx] ?? baseWeight;
        const next = curr + (target - curr) * 0.18;
        if (Math.abs(next - curr) > 0.35 || Math.abs(next - target) > 0.5) {
          anyMoving = true;
        }
        if (Math.abs(next - curr) > 0.25) {
          weights.current[idx] = next;
          el.style.fontVariationSettings = `'wght' ${next.toFixed(1)}`;
          el.style.fontWeight = String(Math.round(next));
        }
      });

      if (anyMoving) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    startLoopRef.current = () => {
      cacheCenters();
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      startLoopRef.current = null;
    };
  }, [text, minWeight, maxWeight, baseWeight, sigmaRatio, fitWidth]);

  return (
    <div
      ref={outerRef}
      onPointerEnter={(e) => {
        pointerX.current = e.clientX;
        startLoopRef.current?.();
      }}
      onPointerMove={(e) => {
        pointerX.current = e.clientX;
        startLoopRef.current?.();
      }}
      onPointerLeave={() => {
        pointerX.current = null;
        startLoopRef.current?.();
      }}
      className={fitWidth ? "flex w-full justify-center overflow-hidden" : undefined}
    >
      <div
        ref={innerRef}
        className={`inline-block whitespace-nowrap ${className}`}
      >
        {Array.from(text).map((char, idx) => (
          <span
            key={`${char}-${idx}`}
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            className="inline-block"
            style={{
              fontWeight: baseWeight,
              fontVariationSettings: `'wght' ${baseWeight}`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>
    </div>
  );
}
