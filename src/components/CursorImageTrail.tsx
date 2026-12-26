"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface CursorImageTrailProps {
  children: ReactNode;
  images: string[];
  className?: string;
}

/**
 * Ashish-style Cursor Image Trail (verified from user video 00:02.0 -> 00:08.5):
 * - Spawns a tilted, rounded project photo card every ~95px of pointer travel
 * - Uses native Web Animations API for zero React re-renders and crisp 60fps
 * - Drifts gently downward and fades out cleanly when you stop moving
 * - Disabled on touch devices & prefers-reduced-motion
 */
export function CursorImageTrail({
  children,
  images,
  className = "",
}: CursorImageTrailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trailLayerRef = useRef<HTMLDivElement>(null);
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  const imgIdx = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const layer = trailLayerRef.current;
    if (!container || !layer || images.length === 0) return;

    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const threshold = 92;

    const spawn = (x: number, y: number) => {
      const src = images[imgIdx.current % images.length];
      imgIdx.current += 1;

      const card = document.createElement("div");
      const rot = (Math.random() - 0.5) * 20; // -10deg to +10deg
      const w = 136 + Math.floor(Math.random() * 44); // 136-180px
      const h = Math.round(w * 0.68);

      card.style.position = "absolute";
      card.style.left = `${x}px`;
      card.style.top = `${y}px`;
      card.style.width = `${w}px`;
      card.style.height = `${h}px`;
      card.style.marginLeft = `${-w / 2}px`;
      card.style.marginTop = `${-h / 2}px`;
      card.style.borderRadius = "14px";
      card.style.overflow = "hidden";
      card.style.pointerEvents = "none";
      card.style.boxShadow = "0 18px 40px -12px rgba(17, 16, 19, 0.28)";
      card.style.border = "1px solid rgba(255, 255, 255, 0.55)";
      card.style.willChange = "transform, opacity";

      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.draggable = false;
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.objectFit = "cover";
      card.appendChild(img);

      layer.appendChild(card);

      // Keep DOM bounded
      while (layer.children.length > 14) {
        layer.firstElementChild?.remove();
      }

      const anim = card.animate(
        [
          {
            opacity: 0,
            transform: `scale(0.55) rotate(${rot - 4}deg) translateY(0px)`,
          },
          {
            opacity: 1,
            transform: `scale(1) rotate(${rot}deg) translateY(0px)`,
            offset: 0.22,
          },
          {
            opacity: 1,
            transform: `scale(0.98) rotate(${rot}deg) translateY(10px)`,
            offset: 0.58,
          },
          {
            opacity: 0,
            transform: `scale(0.86) rotate(${rot + 2}deg) translateY(44px)`,
          },
        ],
        {
          duration: 1150,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        }
      );

      anim.onfinish = () => {
        card.remove();
      };
    };

    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (!lastPos.current) {
        lastPos.current = { x, y };
        spawn(x, y);
        return;
      }

      const dist = Math.hypot(x - lastPos.current.x, y - lastPos.current.y);
      if (dist >= threshold) {
        lastPos.current = { x, y };
        spawn(x, y);
      }
    };

    const onLeave = () => {
      lastPos.current = null;
    };

    container.addEventListener("pointermove", onMove, { passive: true });
    container.addEventListener("pointerleave", onLeave);

    return () => {
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      layer.innerHTML = "";
    };
  }, [images]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Trail Layer sits behind the headline in the same stacking context */}
      <div
        ref={trailLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
