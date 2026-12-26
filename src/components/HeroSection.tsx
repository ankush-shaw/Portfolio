"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/portfolio";
import { MagneticGrid } from "./MagneticGrid";
import { VariableWaveText } from "./VariableWaveText";
import { TechOrbit3D } from "./TechOrbit3D";
import { WaveMarquee } from "./WaveMarquee";
import { SplitPillButton } from "./SplitPillButton";
import { useContactModal } from "./ContactModal";

/**
 * Approved Hero Split Frame combining all 4 favorites + Hero Trio:
 * - #1 Magnetic '+' Crosshair Grid + Liquid Spotlight
 * - #2 Variable-Weight Piano Wave on Headline (FULL-STACK / developer / & ARCHITECT)
 * - #3 Interactive 3D Tech Orbit (authentic Ankush stack)
 * - Right Warm-White Inset Card (inline nav, intro, Résumé PDF, live clock & availability)
 * - Oversized Curved Sinusoidal SVG Wave Marquee along lower edge
 */
export function HeroSection() {
  const heroOrangeRef = useRef<HTMLDivElement>(null);
  const { openModal } = useContactModal();
  const [roleIdx, setRoleIdx] = useState(0);
  const [localTime, setLocalTime] = useState("--:--");

  // Cycle role word (jab.dev hero)
  useEffect(() => {
    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.roleCycle.length);
    }, 2800);
    return () => clearInterval(id);
  }, []);

  // Live local time
  useEffect(() => {
    const update = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-GB", {
            timeZone: PROFILE.timezone,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setLocalTime("12:00");
      }
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  const handleCV = () => {
    if (PROFILE.resumeUrl) {
      window.open(PROFILE.resumeUrl, "_blank", "noreferrer");
    } else {
      toast("Drop your PDF in /public/resume.pdf and set PROFILE.resumeUrl in src/data/portfolio.ts");
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] bg-[#F4F1EB] p-2.5 sm:p-3.5"
    >
      <div className="mx-auto grid min-h-[calc(100svh-1.75rem)] max-w-[1680px] gap-2.5 sm:gap-3.5 lg:grid-cols-12">
        {/* LEFT 70%: Glowing Vermilion-Orange Interactive Stage */}
        <div
          ref={heroOrangeRef}
          style={{
            background:
              "radial-gradient(75% 95% at 42% 38%, #ff783b 0%, #ff5924 30%, #f24618 65%, #c8330e 100%)",
          }}
          className="hero-vermilion relative flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#FF4D1F] text-[#FFFAF5] shadow-[0_24px_64px_-28px_rgba(200,51,14,0.45)] lg:col-span-8 xl:col-span-9"
        >
          {/* #1 Magnetic '+' Crosshair Grid */}
          <MagneticGrid containerRef={heroOrangeRef} />

          {/* Top Bar inside Orange Panel */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative z-10 flex items-center justify-between px-6 pt-6 sm:px-10 sm:pt-8"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#FFFAF5]">
                {PROFILE.brand}
              </span>
              <span className="font-mono text-[11px] text-white/55">
                &lt;h1&gt;
              </span>
            </div>
            <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 sm:flex">
              <span>{PROFILE.location}</span>
              <span>·</span>
              <span className="tabular-nums">{localTime} IST</span>
            </div>
          </motion.div>

          {/* Main Asymmetric Content: Wave Headline + 3D Tech Orbit */}
          <div className="relative z-10 grid flex-1 items-center gap-8 px-6 py-6 sm:px-10 lg:grid-cols-12">
            {/* Left: #2 Headline Variable-Weight Piano Wave */}
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 38, rotate: -1.6 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-[clamp(2.8rem,6.1vw,5.6rem)] uppercase leading-[0.9] tracking-[-0.04em] text-[#FFFAF5]"
              >
                <VariableWaveText
                  text="FULL-STACK"
                  minWeight={260}
                  maxWeight={800}
                  baseWeight={760}
                  className="whitespace-nowrap"
                />

                <span className="mt-1 flex items-baseline gap-3">
                  <span className="font-serif italic font-light lowercase tracking-[-0.02em] text-[#FFF4E8]">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={PROFILE.roleCycle[roleIdx]}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-block"
                      >
                        {PROFILE.roleCycle[roleIdx].toLowerCase()}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>

                <span className="inline-flex items-baseline gap-3">
                  <VariableWaveText
                    text="& CREATIVE"
                    minWeight={260}
                    maxWeight={800}
                    baseWeight={760}
                    className="whitespace-nowrap"
                  />
                  <span className="font-mono text-xs font-normal tracking-normal text-white/55">
                    &lt;/h1&gt;
                  </span>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-6 max-w-md text-sm leading-relaxed text-white/90 sm:text-base"
              >
                {PROFILE.heroSubtitle}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.52 }}
                className="mt-7 flex flex-wrap items-center gap-5"
              >
                <SplitPillButton
                  href="#work"
                  label="Selected Work"
                  variant="white-orange"
                />
                <button
                  type="button"
                  onClick={() => openModal("internship")}
                  className="border-b border-white/60 pb-0.5 text-sm font-medium text-[#FFFAF5] transition hover:border-white cursor-pointer"
                >
                  Get in touch
                </button>
              </motion.div>

              <p className="mt-4 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-white/60 md:block">
                Sweep cursor over headline to ripple weights
              </p>
            </div>

            {/* Right: #3 Interactive 3D Tech Orbit */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <TechOrbit3D />
            </motion.div>
          </div>

          {/* Bottom Oversized Curved Sinusoidal Wave Ribbon (jab.dev) */}
          <div className="relative z-10 -mb-2 pt-1">
            <WaveMarquee />
          </div>
        </div>

        {/* RIGHT 30%: Crisp Warm-White Inset Panel (ashishtewari.in) */}
        <motion.aside
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between rounded-[22px] border border-[#111013]/8 bg-[#FFFDF9] p-6 text-[#111013] shadow-[0_12px_40px_-24px_rgba(17,16,19,0.12)] sm:p-8 lg:col-span-4 xl:col-span-3"
        >
          {/* Inline Hero Nav (swaps to frosted global bar after scroll!) */}
          <nav
            aria-label="Hero navigation"
            className="flex items-center justify-between border-b border-[#111013]/10 pb-5 text-xs font-medium text-[#111013]"
          >
            <a href="#work" className="transition hover:text-[#FF4D1F]">
              Work
            </a>
            <a href="#about" className="transition hover:text-[#FF4D1F]">
              About
            </a>
            <a href="#capabilities" className="transition hover:text-[#FF4D1F]">
              Stack
            </a>
            <button
              type="button"
              onClick={() => openModal("project")}
              className="transition hover:text-[#FF4D1F] cursor-pointer"
            >
              Contact
            </button>
          </nav>

          {/* Mid Intro */}
          <div className="my-10">
            <p className="font-display text-2xl font-medium leading-[1.28] tracking-[-0.02em] text-[#111013] sm:text-[1.6rem]">
              {PROFILE.cardIntroPre}
              <span className="font-semibold text-[#FF4D1F]">
                {PROFILE.cardIntroAccent}
              </span>
              {PROFILE.cardIntroPost}
            </p>

            {/* Quick Verified Social Links */}
            <div className="mt-6 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#666057]">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 border-b border-transparent transition hover:border-[#FF4D1F] hover:text-[#FF4D1F]"
                >
                  {s.label} <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Warm Ivory Résumé Card + Availability */}
          <div className="space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="rounded-[18px] border border-[#E9DDD1] bg-[#F6ECE3] p-5"
            >
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#7D5A47]">
                Résumé
              </p>
              <p className="mt-1.5 font-display text-lg font-bold text-[#1D0902]">
                {PROFILE.fullName}
              </p>
              <p className="text-xs text-[#7D5A47]">
                Narula Institute of Technology · CSE
              </p>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={handleCV}
                  className="group inline-flex w-full items-center justify-between rounded-full bg-[#1D0902] px-4 py-2.5 text-xs font-semibold text-[#FFFAF5] transition hover:bg-[#FF4D1F] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Download className="h-3.5 w-3.5" />
                    <span className="relative inline-block overflow-hidden leading-[1.2]">
                      <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                        Download CV
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-full block w-full transition-transform duration-300 ease-out group-hover:-translate-y-full"
                      >
                        Download CV
                      </span>
                    </span>
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FF4D1F] text-[#FFFAF5] transition group-hover:bg-[#1D0902]">
                    →
                  </span>
                </button>
              </div>
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7D5A47]">
                {PROFILE.resumeMeta}
              </p>
            </motion.div>

            {/* Availability Status */}
            <div className="flex items-center justify-between gap-2 pt-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#111013]">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#16A34A]" />
                </span>
                {PROFILE.availabilityShort}
              </span>
              <span className="text-[#666057]">Open</span>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
