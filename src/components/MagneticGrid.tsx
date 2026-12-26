"use client";

import { useEffect, useRef } from "react";

interface MagneticGridProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * #1 Magnetic '+' Crosshair Grid + Warm Liquid Spotlight
 * Every '+' tick turns, scales, and brightens smoothly toward the cursor
 * using requestAnimationFrame canvas rendering (zero React re-renders, 60fps).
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

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);

    const gap = 82;
    const influenceRadius = 210;

    const draw = () => {
      // Smooth cursor damping
      if (mouse.active) {
        if (mouse.sx < -500) {
          mouse.sx = mouse.x;
          mouse.sy = mouse.y;
        }
        mouse.sx += (mouse.x - mouse.sx) * 0.14;
        mouse.sy += (mouse.y - mouse.sy) * 0.14;
      } else {
        mouse.sx += (-999 - mouse.sx) * 0.05;
        mouse.sy += (-999 - mouse.sy) * 0.05;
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
      if (mouse.sx > -200 && mouse.sy > -200) {
        const grad = ctx.createRadialGradient(
          mouse.sx,
          mouse.sy,
          10,
          mouse.sx,
          mouse.sy,
          260
        );
        grad.addColorStop(0, "rgba(255, 232, 200, 0.24)");
        grad.addColorStop(0.45, "rgba(255, 165, 95, 0.08)");
        grad.addColorStop(1, "rgba(255, 120, 50, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Magnetic '+' crosshair intersections
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          const dx = mouse.sx - x;
          const dy = mouse.sy - y;
          const dist = Math.hypot(dx, dy);
          const pull =
            !reduced && dist < influenceRadius
              ? 1 - dist / influenceRadius
              : 0;
          const eased = pull * pull;

          const angle = eased > 0 ? Math.atan2(dy, dx) * (0.35 + eased * 0.65) : 0;
          const arm = 5 + eased * 5;
          const alpha = 0.24 + eased * 0.72;
          const ox = eased * (dx / (dist || 1)) * -8;
          const oy = eased * (dy / (dist || 1)) * -8;

          ctx.save();
          ctx.translate(x + ox, y + oy);
          ctx.rotate(angle);
          ctx.strokeStyle = `rgba(255, 250, 245, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1 + eased * 0.8;
          ctx.beginPath();
          ctx.moveTo(-arm, 0);
          ctx.lineTo(arm, 0);
          ctx.moveTo(0, -arm);
          ctx.lineTo(0, arm);
          ctx.stroke();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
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
