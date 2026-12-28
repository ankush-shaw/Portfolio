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
              aria-label="Open contact modal"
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

          {/* 4 Outlined Glass Icon Nav Cards w/ Frosted Hover Sweep (portfon video 00:19.6) */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Home", href: "#home", icon: Home },
              { label: "Work", href: "#work", icon: Briefcase },
              { label: "About", href: "#about", icon: User },
              { label: "Stack", href: "#capabilities", icon: Layers },
            ].map((nav) => {
              const Icon = nav.icon;
              return (
                <Link
                  key={nav.label}
                  href={nav.href}
                  className="group flex h-28 flex-col justify-between rounded-[20px] border border-white/14 bg-white/[0.02] p-5 transition-all duration-300 hover:border-white/40 hover:bg-white/[0.16] hover:backdrop-blur-md"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition group-hover:bg-acc group-hover:text-acc-fg">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="flex items-center justify-between text-sm font-medium text-paper">
                    {nav.label}
                    <ArrowUpRight className="h-4 w-4 opacity-50 transition group-hover:opacity-100" />
                  </span>
                </Link>
              );
            })}
          </div>

        </div>

        {/* Edge-to-Edge Title-Case Variable-Weight Piano-Wave Wordmark + Expressive Googly Eyes */}
        <div className="mt-10 w-full border-t border-white/10 px-2 pt-8 pb-4 sm:px-5">
          <div className="mx-auto mb-5 flex max-w-[1440px] flex-col items-center gap-2 px-3 sm:mb-6">
            <GooglyEyes size="lg" />
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] mt-1 text-paper/45">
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
