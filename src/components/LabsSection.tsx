"use client";

import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { LABS, type LabItem } from "@/data/portfolio";

/**
 * Tactile 3D-tilt Lab Card with pointer-tracked Acid-Lime spotlight glare
 * Zero React re-renders per frame: mutates transform & CSS vars directly via refs.
 */
function TiltLabCard({ lab, index }: { lab: LabItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 11; // subtle ±5.5deg
    const rotateX = (0.5 - py) * 11;

    el.style.transition = "transform 80ms linear, border-color 220ms ease, box-shadow 220ms ease";
    el.style.transform = `perspective(960px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;

    if (spotRef.current) {
      spotRef.current.style.opacity = "1";
      spotRef.current.style.background = `radial-gradient(290px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, color-mix(in srgb, var(--acc) 34%, transparent), transparent 68%)`;
    }
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transition = "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms ease, box-shadow 260ms ease";
    el.style.transform = "perspective(960px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        data-cursor="open"
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ transformStyle: "preserve-3d" }}
        className="group dot-matrix-light relative flex h-full min-h-[268px] flex-col justify-between overflow-hidden rounded-[22px] border border-ink/12 bg-[#F7F4EE] p-6 will-change-transform hover:border-acc-text/55 hover:shadow-[0_24px_48px_-26px_rgba(15,18,14,0.32)] cursor-pointer"
      >
        {/* Full-card clickable Link overlay (triggers Acid-Lime/Obsidian curtain!) */}
        {lab.href && (
          <Link
            href={lab.href}
            aria-label={`Open ${lab.title} case study`}
            className="absolute inset-0 z-[5]"
          />
        )}

        {/* Pointer-tracked Acid-Lime radial spotlight */}
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
        />

        {/* Crisp inner content lifted slightly on Z axis */}
        <div
          className="pointer-events-none relative z-10"
          style={{ transform: "translateZ(20px)" }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/12 bg-white px-3 py-1 font-mono text-[10px] font-medium text-ink shadow-xs">
              <FlaskConical className="h-3 w-3 text-acc-text" />
              {lab.badge}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
              {lab.index}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink transition-colors duration-200 group-hover:text-ink">
            {lab.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#524D45]">
            {lab.description}
          </p>
        </div>

        <div
          className="pointer-events-none relative z-10 mt-6 flex items-center justify-between gap-3 border-t border-ink/10 pt-4"
          style={{ transform: "translateZ(14px)" }}
        >
          <div className="flex flex-wrap gap-1.5">
            {lab.stack.map((t) => (
              <span
                key={t}
                className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] text-[#524D45]"
              >
                {t}
              </span>
            ))}
          </div>
          {lab.githubUrl ? (
            <a
              href={lab.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto relative z-20 inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-full px-2.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-acc/25 hover:text-acc-text"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-mute transition-colors group-hover:text-acc-text">
              {lab.status}
              <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Labs & Concept Explorations — 3D Tilt + Radial Spotlight Dot-Matrix Cards
 */
export function LabsSection() {
  return (
    <section
      id="labs"
      className="border-t border-ink/10 bg-paper-2 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
              Labs &amp; Concepts
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] text-ink sm:text-5xl">
              Explorations in{" "}
              <span className="font-serif italic font-light text-acc-text">
                progress.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#524D45]">
            Early concepts, hackathon leads, and Web3 experiments — clearly
            labeled as works in progress.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {LABS.map((lab, i) => (
            <TiltLabCard key={lab.index} lab={lab} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
