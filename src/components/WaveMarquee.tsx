"use client";

import { useEffect, useRef } from "react";
import { PROFILE } from "@/data/portfolio";

/**
 * Curved sinusoidal SVG text-path wave marquee inspired by jab.dev
 */
export function WaveMarquee() {
  const offsetRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let offset = 0;
    let rafId = 0;
    const step = () => {
      offset = (offset - 0.045) % 50;
      if (offsetRef.current) {
        offsetRef.current.setAttribute("startOffset", `${offset}%`);
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const repeated = `${PROFILE.waveItems} ✦ ${PROFILE.waveItems} ✦ ${PROFILE.waveItems} ✦ ${PROFILE.waveItems} ✦ `;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 92"
        preserveAspectRatio="none"
        className="h-14 w-full sm:h-20"
      >
        <defs>
          <path
            id="heroWavePath"
            d="M -120 60 Q 150 20, 420 56 T 960 44 T 1360 58"
            fill="none"
          />
        </defs>
        {/* Translucent ribbon backing */}
        <use
          href="#heroWavePath"
          stroke="rgba(255,250,245,0.14)"
          strokeWidth="30"
          strokeLinecap="round"
        />
        <text
          fill="rgba(255,250,245,0.92)"
          fontSize="14"
          fontFamily="var(--font-spline-mono), monospace"
          fontWeight="500"
          letterSpacing="3.4"
          dominantBaseline="central"
        >
          <textPath ref={offsetRef} href="#heroWavePath" startOffset="0%">
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
