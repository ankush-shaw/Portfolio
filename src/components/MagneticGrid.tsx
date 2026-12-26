"use client";

import { useEffect, useRef } from "react";

interface MagneticGridProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * #1 Magnetic '+' Crosshair Grid + Warm Liquid Spotlight (low-cost 60fps edition!)
 * - Caps DPR at 1.5 (cuts fill rate ~44% on Retina with crisp lines)
 * - Auto-sleeps rAF completely when pointer leaves & settles, or when scrolled offscreen
 * - Uses direct cos/sin math instead of per-tick ctx.save()/restore()
 */
export function MagneticGrid({ containerRef }: MagneticGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -999, y: -999, sx: -999, sy: -999, active: false };
    let width = 0;
    let height = 0;
    let rafId = 0;
    let inView = true;

    const gap = 82;
    const influenceRadius = 210;

    const draw = () => {
      if (mouse.active) {
        if (mouse.sx < -500) {
          mouse.sx = mouse.x;
          mouse.sy = mouse.y;
        }
        mouse.sx += (mouse.x - mouse.sx) * 0.16;
        mouse.sy += (mouse.y - mouse.sy) * 0.16;
      } else {
        mouse.sx += (-999 - mouse.sx) * 0.08;
        mouse.sy += (-999 - mouse.sy) * 0.08;
      }

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural vertical & horizontal hairlines
      ctx.strokeStyle = "rgba(255, 250, 245, 0.075)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = gap / 2; x < width; x += gap) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = gap / 2; y < height; y += gap) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Warm liquid radial spotlight under cursor
      const hasCursor = mouse.sx > -220 && mouse.sy > -220;
      if (hasCursor) {
        const grad = ctx.createRadialGradient(
          mouse.sx,
          mouse.sy,
          10,
          mouse.sx,
          mouse.sy,
          250
        );
        grad.addColorStop(0, "rgba(255, 232, 200, 0.22)");
        grad.addColorStop(0.45, "rgba(255, 165, 95, 0.08)");
        grad.addColorStop(1, "rgba(255, 120, 50, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Batched static '+' crosshairs outside cursor influence
      ctx.strokeStyle = "rgba(255, 250, 245, 0.24)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const dx = mouse.sx - x;
          const dy = mouse.sy - y;
          if (!reduced && hasCursor && dx * dx + dy * dy < influenceRadius * influenceRadius) {
            continue;
          }
          ctx.moveTo(x - 5, y);
          ctx.lineTo(x + 5, y);
          ctx.moveTo(x, y - 5);
          ctx.lineTo(x, y + 5);
        }
      }
      ctx.stroke();

      // Only iterate & rotate the handful of ticks near the cursor (zero save/restore!)
      if (!reduced && hasCursor) {
        for (let x = gap / 2; x < width; x += gap) {
          for (let y = gap / 2; y < height; y += gap) {
            const dx = mouse.sx - x;
            const dy = mouse.sy - y;
            const distSq = dx * dx + dy * dy;
            if (distSq >= influenceRadius * influenceRadius) continue;

            const dist = Math.sqrt(distSq);
            const pull = 1 - dist / influenceRadius;
            const eased = pull * pull;

            const angle = Math.atan2(dy, dx) * (0.35 + eased * 0.65);
            const arm = 5 + eased * 5;
            const alpha = 0.24 + eased * 0.72;
            const inv = 1 / (dist || 1);
            const cx = x + eased * (dx * inv) * -8;
            const cy = y + eased * (dy * inv) * -8;
            const c = Math.cos(angle) * arm;
            const s = Math.sin(angle) * arm;

            ctx.strokeStyle = `rgba(255, 250, 245, ${alpha.toFixed(2)})`;
            ctx.lineWidth = 1 + eased * 0.8;
            ctx.beginPath();
            ctx.moveTo(cx - c, cy - s);
            ctx.lineTo(cx + c, cy + s);
            ctx.moveTo(cx + s, cy - c);
            ctx.lineTo(cx - s, cy + c);
            ctx.stroke();
          }
        }
      }

      // Auto-sleep when cursor has settled or left
      const settling =
        mouse.active
          ? Math.abs(mouse.x - mouse.sx) > 0.35 || Math.abs(mouse.y - mouse.sy) > 0.35
          : mouse.sx > -260 || mouse.sy > -260;

      if (inView && settling) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (inView && !rafId) rafId = requestAnimationFrame(draw);
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) wake();
      },
      { threshold: 0.01 }
    );
    io.observe(container);

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      wake();
    };

    const onLeave = () => {
      mouse.active = false;
      wake();
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
