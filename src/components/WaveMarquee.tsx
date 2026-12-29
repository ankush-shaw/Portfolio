"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

interface WaveConfig {
  width: number;
  height: number;
  fontSize: number;
  amplitude: number;
  wavelength: number;
  speed: number; // px / sec
  strokeWidth: number;
}

function getWaveConfig(width: number): WaveConfig {
  if (width < 640) {
    return {
      width,
      height: 108,
      fontSize: 26,
      amplitude: 18,
      wavelength: 420,
      speed: 38,
      strokeWidth: 52,
    };
  }
  if (width < 1024) {
    return {
      width,
      height: 132,
      fontSize: 34,
      amplitude: 24,
      wavelength: 560,
      speed: 46,
      strokeWidth: 66,
    };
  }
  return {
    width,
    height: 156,
    fontSize: 42,
    amplitude: 30,
    wavelength: 660,
    speed: 54,
    strokeWidth: 78,
  };
}

function buildSinePath(width: number, height: number, amplitude: number, wavelength: number) {
  const pad = 260;
  const midY = height / 2;
  const step = 10;
  const parts: string[] = [];
  for (let x = -pad; x <= width + pad; x += step) {
    const y = midY + Math.sin((x / wavelength) * Math.PI * 2) * amplitude;
    parts.push(`${parts.length === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return parts.join(" ");
}

/**
 * Oversized curved sinusoidal SVG text-path wave marquee inside the Hero panel
 * (inspired by joseadrianbuctuanon.dev / jab.dev).
 * - Measured 1:1 via ResizeObserver so bold display glyphs never stretch/distort
 * - Seamless pixel-exact infinite loop using 3 identical copies + cached ruler
 * - Subtle scroll-velocity momentum boost with exponential damping
 */
export function WaveMarquee() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const [width, setWidth] = useState(1100);

  const cfg = useMemo(() => getWaveConfig(width), [width]);
  const pathD = useMemo(
    () => buildSinePath(cfg.width, cfg.height, cfg.amplitude, cfg.wavelength),
    [cfg.width, cfg.height, cfg.amplitude, cfg.wavelength]
  );

  // Track exact container width for distortion-free typography
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const update = () => {
      const next = Math.max(300, Math.round(el.getBoundingClientRect().width));
      setWidth((prev) => (prev === next ? prev : next));
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Seamless rAF glide + gentle scroll-velocity momentum boost (cached cycle width)
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let offset = 0;
    let rafId = 0;
    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;
    let cycleLen = 0;
    let inView = true;

    const measureCycle = () => {
      if (measureRef.current) {
        cycleLen = measureRef.current.getComputedTextLength();
      }
    };

    measureCycle();
    let cancelled = false;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    document.fonts?.ready.then(() => {
      if (!cancelled) measureCycle();
    });

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollY;
      lastScrollY = y;
      scrollBoost = Math.max(-180, Math.min(200, scrollBoost + dy * 1.2));
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    const step = (now: number) => {
      if (!inView || cancelled) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      scrollBoost *= Math.exp(-dt * 4.5);

      if (cycleLen === 0) measureCycle();

      if (cycleLen > 0) {
        offset -= (cfg.speed + scrollBoost) * dt;
        while (offset <= -cycleLen) offset += cycleLen;
        while (offset > 0) offset -= cycleLen;
        textPathRef.current?.setAttribute("startOffset", `${offset.toFixed(1)}`);
      }

      rafId = requestAnimationFrame(step);
    };

    const el = wrapRef.current;
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !rafId && !startTimer) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.01 }
    );
    if (el) io.observe(el);

    // Brief grace delay so initial React hydration finishes without SVG textPath reflow contention
    startTimer = setTimeout(() => {
      startTimer = null;
      if (!cancelled && inView && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    }, 650);

    return () => {
      cancelled = true;
      if (startTimer) clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [cfg.speed, cfg.fontSize, width]);

  // Flat single string instead of 72 <tspan> nodes -> ~95 fewer DOM nodes & far faster SVG shaping
  const cycleText = `${PROFILE.tickerItems.join("\u00A0\u00A0✦\u00A0\u00A0")}\u00A0\u00A0✦\u00A0\u00A0`;
  const repeatedText = `${cycleText}${cycleText}${cycleText}`;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden"
    >
      <svg
        width={cfg.width}
        height={cfg.height}
        viewBox={`0 0 ${cfg.width} ${cfg.height}`}
        className="block w-full select-none"
      >
        <defs>
          <path id="heroWavePath" d={pathD} fill="none" />
        </defs>

        {/* Translucent warm ribbon backing behind the oversized wave */}
        <use
          href="#heroWavePath"
          stroke="rgba(15,18,14,0.09)"
          strokeWidth={cfg.strokeWidth}
          strokeLinecap="round"
        />

        {/* Hidden single-cycle ruler for pixel-exact infinite wrap */}
        <text
          ref={measureRef}
          x="-99999"
          y="-99999"
          visibility="hidden"
          fontSize={cfg.fontSize}
          fontFamily="var(--font-bricolage), 'Bricolage Grotesque', system-ui, sans-serif"
          fontWeight="700"
          letterSpacing="-0.015em"
        >
          {cycleText}
        </text>

        {/* Three identical copies gliding along the deep sinusoidal wave */}
        <text
          fontSize={cfg.fontSize}
          fill="var(--ink)"
          fontFamily="var(--font-bricolage), 'Bricolage Grotesque', system-ui, sans-serif"
          fontWeight="700"
          letterSpacing="-0.015em"
          dominantBaseline="central"
        >
          <textPath
            ref={textPathRef}
            href="#heroWavePath"
            startOffset="0"
          >
            {repeatedText}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
