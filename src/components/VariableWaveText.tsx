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
 * Gaussian variable-font weight piano wave (ashishtewari.in footer showstopper)
 * With optional `fitWidth`: measures actual rendered width and scales fontSize
 * mathematically so the wordmark fills 100% edge-to-edge without ever clipping!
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

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const chars = Array.from(text);
    weights.current = chars.map(() => baseWeight);

    const fit = () => {
      if (!fitWidth || !outer || !inner) return;
      // Measure at a reference 100px size, then scale precisely to fill 97% of outer width
      inner.style.fontSize = "100px";
      const measured = inner.scrollWidth;
      if (measured > 0) {
        const target = (outer.clientWidth * 0.97 * 100) / measured;
        inner.style.fontSize = `${Math.floor(target)}px`;
      }
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(outer);
    document.fonts?.ready.then(fit);

    let rafId = 0;
    const animate = () => {
      const sigma = (outer.getBoundingClientRect().width || 900) * sigmaRatio;

      letterRefs.current.forEach((el, idx) => {
        if (!el) return;
        let target = baseWeight;
        if (pointerX.current !== null) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const d = Math.abs(pointerX.current - cx);
          const falloff = Math.exp(-(d * d) / (2 * sigma * sigma));
          target = minWeight + (maxWeight - minWeight) * falloff;
        }
        const curr = weights.current[idx] ?? baseWeight;
        const next = curr + (target - curr) * 0.16;
        weights.current[idx] = next;
        el.style.fontVariationSettings = `'wght' ${next.toFixed(1)}`;
        el.style.fontWeight = String(Math.round(next));
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [text, minWeight, maxWeight, baseWeight, sigmaRatio, fitWidth]);

  return (
    <div
      ref={outerRef}
      onPointerMove={(e) => {
        pointerX.current = e.clientX;
      }}
      onPointerLeave={() => {
        pointerX.current = null;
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
            className="inline-block will-change-[font-variation-settings]"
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
