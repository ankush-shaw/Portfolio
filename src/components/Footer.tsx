"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import {
  ArrowUp,
  ArrowUpRight,
  Copy,
  Check,
  Home,
  Briefcase,
  User,
  Layers,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { VariableWaveText } from "./VariableWaveText";
import { useContactModal } from "./ContactModal";
import { NowStatusWidget } from "./NowStatusWidget";
import { GooglyEyes } from "./GooglyEyes";
import {
  StickerCodeTag3D,
  StickerCoffee3D,
  StickerRetroPC3D,
  StickerRocket3D,
} from "./KineticStickers";

/**
 * Monolithic Footer combining all 4 favorites:
 * - Curved var(--acc) wave edge (guiferreira.com video 00:53.3)
 * - Rotating circular CTA stamp (guiferreira.com)
 * - 4 outlined glass icon nav tiles w/ frosted hover sweep (portfon video 00:19.6)
 * - Copy email + availability pills (jab.dev)
 * - Giant ANKUSH SHAW variable-weight piano-wave wordmark (ashish video 00:44.0)
 */
export function Footer() {
  const { openModal } = useContactModal();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  return (
    <div id="contact" className="relative bg-paper pt-6">
      {/* Curved var(--acc) wave edge transitioning into dark footer slab */}
      <div className="relative overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
          aria-hidden="true"
        >
          <path
            d="M0,46 Q720,-22 1440,46 L1440,72 L0,72 Z"
            fill="var(--acc)"
          />
          <path
            d="M0,58 Q720,-6 1440,58 L1440,72 L0,72 Z"
            fill="var(--ink)"
          />
        </svg>
      </div>

      <footer className="relative overflow-hidden bg-ink pt-16 pb-8 text-paper">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Top Row: CTA + Rotating Circular Stamp */}
          <div className="flex flex-col justify-between gap-10 border-b border-white/12 pb-14 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-acc-soft">
                Say hello · {PROFILE.location}
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.04em] sm:text-6xl">
                Have an idea worth{" "}
                <span className="font-serif italic font-light text-acc">
                  building?
                </span>
              </h2>

              <div className="mt-6 flex flex-wrap gap-2">
                {PROFILE.openTo.map((item) => {
                  const isProject =
                    item.toLowerCase().includes("build") ||
                    item.toLowerCase().includes("hackathon");
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() =>
                        openModal(isProject ? "project" : "internship", item)
                      }
                      className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#CFC8BE] transition hover:border-acc hover:text-acc-cream cursor-pointer"
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display text-2xl font-semibold tracking-tight text-paper underline decoration-acc decoration-2 underline-offset-8 transition hover:text-acc sm:text-3xl"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full bg-acc px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-acc-fg transition hover:bg-white hover:text-ink cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  {copied ? "Copied" : "Copy email"}
                </button>
              </div>
            </div>

            {/* Rotating Circular CTA Stamp (guiferreira.com) */}
            <button
              type="button"
              onClick={() => openModal("project")}
              aria-label="Let's build something great — Say hi"
              className="group relative hidden h-36 w-36 shrink-0 items-center justify-center rounded-full border border-white/12 transition hover:scale-105 cursor-pointer lg:flex"
            >
              <svg
                viewBox="0 0 120 120"
                className="animate-slow-spin h-full w-full p-1"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="stampCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#CFC8BE"
                  fontSize="8.8"
                  fontFamily="var(--font-spline-mono), monospace"
                  letterSpacing="2.4"
                >
                  <textPath href="#stampCircle">
                    ✦ LET&apos;S BUILD SOMETHING GREAT • SAY HI
                  </textPath>
                </text>
              </svg>
              <span className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-acc text-acc-fg transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-6 w-6" />
              </span>
            </button>
          </div>

          {/* 4 Refined Tactile 3D Sticker Nav Cards (calm dark surfaces + subtle Acid-Lime accents) */}
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-11 pt-2 sm:mt-16 sm:gap-5 lg:grid-cols-4">
            {[
              {
                num: "01",
                label: "Home",
                sub: "Back to top",
                href: "#home",
                icon: Home,
                cardCls:
                  "bg-[#161A14] text-paper border-white/15 shadow-[5px_5px_0_0_rgba(184,242,29,0.24)] hover:border-acc/50 hover:shadow-[8px_8px_0_0_rgba(184,242,29,0.45)] active:shadow-[2px_2px_0_0_rgba(184,242,29,0.3)]",
                badgeCls: "bg-white/[0.08] text-acc border border-white/12 group-hover:bg-acc group-hover:text-acc-fg",
                subCls: "text-paper/70",
                arrowCls: "bg-white/[0.08] text-paper/85 group-hover:bg-acc group-hover:text-acc-fg",
                sticker: (
                  <StickerRocket3D className="h-full w-full opacity-95 transition-transform duration-300 group-hover:-translate-y-2 group-hover:translate-x-1 group-hover:rotate-12" />
                ),
                stickerCls: "-right-2 -top-11 h-20 w-18 rotate-12 sm:-right-3 sm:-top-12 sm:h-22 sm:w-20",
              },
              {
                num: "02",
                label: "About",
                sub: "Story & 9.11 CGPA",
                href: "#about",
                icon: User,
                cardCls:
                  "bg-[#1D201B] text-paper border-white/15 shadow-[5px_5px_0_0_rgba(244,246,240,0.18)] hover:border-paper/45 hover:shadow-[8px_8px_0_0_rgba(244,246,240,0.35)] active:shadow-[2px_2px_0_0_rgba(244,246,240,0.22)]",
                badgeCls: "bg-white/[0.08] text-paper border border-white/12 group-hover:bg-paper group-hover:text-ink",
                subCls: "text-paper/70",
                arrowCls: "bg-white/[0.08] text-paper/85 group-hover:bg-paper group-hover:text-ink",
                sticker: (
                  <StickerCoffee3D className="h-full w-full opacity-95 transition-transform duration-300 group-hover:-translate-y-2 group-hover:-rotate-12" />
                ),
                stickerCls: "-right-1 -top-10 h-18 w-16 -rotate-6 sm:-right-2 sm:-top-12 sm:h-22 sm:w-18",
              },
              {
                num: "03",
                label: "Work",
                sub: "6 case studies",
                href: "#work",
                icon: Briefcase,
                cardCls:
                  "bg-[#E7EAE2] text-ink border-ink/15 shadow-[5px_5px_0_0_rgba(184,242,29,0.36)] hover:border-ink/35 hover:shadow-[8px_8px_0_0_rgba(184,242,29,0.6)] active:shadow-[2px_2px_0_0_rgba(184,242,29,0.4)]",
                badgeCls: "bg-ink text-paper group-hover:bg-acc group-hover:text-acc-fg",
                subCls: "text-ink/75",
                arrowCls: "bg-ink text-paper group-hover:bg-acc group-hover:text-acc-fg",
                sticker: (
                  <StickerRetroPC3D className="h-full w-full transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-6" />
                ),
                stickerCls: "-right-2 -top-10 h-20 w-22 -rotate-6 sm:-right-3 sm:-top-11 sm:h-22 sm:w-24",
              },
              {
                num: "04",
                label: "Stack",
                sub: "Tools & code",
                href: "#capabilities",
                icon: Layers,
                cardCls:
                  "bg-[#182016] text-paper border-white/15 shadow-[5px_5px_0_0_rgba(184,242,29,0.24)] hover:border-acc/50 hover:shadow-[8px_8px_0_0_rgba(184,242,29,0.45)] active:shadow-[2px_2px_0_0_rgba(184,242,29,0.3)]",
                badgeCls: "bg-white/[0.08] text-acc border border-white/12 group-hover:bg-acc group-hover:text-acc-fg",
                subCls: "text-paper/70",
                arrowCls: "bg-white/[0.08] text-paper/85 group-hover:bg-acc group-hover:text-acc-fg",
                sticker: (
                  <StickerCodeTag3D className="h-full w-full opacity-95 transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-110 group-hover:-rotate-6" />
                ),
                stickerCls: "-right-2 -top-7 h-14 w-22 rotate-6 sm:-right-3 sm:-top-9 sm:h-16 sm:w-26",
              },
            ].map((nav) => {
              const Icon = nav.icon;
              return (
                <Link
                  key={nav.label}
                  href={nav.href}
                  className={`group relative flex h-36 flex-col justify-between rounded-[22px] border-2 p-4 transition-all duration-200 ease-out hover:-translate-x-1 hover:-translate-y-1 active:translate-x-1 active:translate-y-1 sm:h-40 sm:p-5 ${nav.cardCls}`}
                >
                  {/* Popping 3D Sticker */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute z-20 ${nav.stickerCls}`}
                  >
                    {nav.sticker}
                  </span>

                  {/* Top Row: Number + Icon badge */}
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-rotate-6 ${nav.badgeCls}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className={`font-mono text-[10px] font-bold tracking-[0.14em] ${nav.subCls}`}>
                      {nav.num}
                    </span>
                  </div>

                  {/* Bottom Row: Bold Title + Subtitle + Arrow Button */}
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-display text-xl font-extrabold uppercase leading-none tracking-[-0.03em] sm:text-2xl">
                        {nav.label}
                      </p>
                      <p className={`mt-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] sm:text-[10px] ${nav.subCls}`}>
                        {nav.sub}
                      </p>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 ${nav.arrowCls}`}
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

        </div>

        {/* Edge-to-Edge Title-Case Variable-Weight Piano-Wave Wordmark + Expressive Googly Eyes */}
        <div className="mt-10 w-full border-t border-white/10 px-2 pt-8 pb-4 sm:px-5">
          <div className="mx-auto mb-5 flex max-w-[1440px] flex-col items-center gap-2 px-3 sm:mb-6">
            <GooglyEyes size="lg" />
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] mt-1 text-paper/70">
              Tap us · Spin around
            </span>
          </div>
          <VariableWaveText
            text="Ankush"
            fitWidth
            minWeight={140}
            maxWeight={900}
            baseWeight={760}
            sigmaRatio={0.14}
            className="select-none font-sans leading-[0.86] tracking-[-0.055em] text-paper"
          />
        </div>

        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Bottom Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E978E]">
            <div className="flex flex-wrap items-center gap-3">
              <span>© 2026 {PROFILE.fullName}</span>
              <NowStatusWidget variant="footer" />
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-paper transition hover:text-acc"
                >
                  {s.label} ↗
                </a>
              ))}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-paper transition hover:border-acc hover:bg-acc hover:text-acc-fg cursor-pointer"
              >
                Back to top <ArrowUp className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
