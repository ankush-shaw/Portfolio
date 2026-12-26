"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { CAPABILITIES, PROJECTS, PROFILE } from "@/data/portfolio";
import { SplitPillButton } from "./SplitPillButton";
import { useContactModal } from "./ContactModal";

const NAV_LINKS = [
  { id: "work", num: "01", label: "Work" },
  { id: "about", num: "02", label: "About" },
  { id: "achievements", num: "03", label: "Journey" },
  { id: "labs", num: "04", label: "Labs" },
];

/**
 * Dual-Header Swap (ashishtewari.in) + Frosted Capsule Pill (jab.dev)
 * - Inside Hero: stays cleanly tucked offscreen (nav lives inside the Hero white card!)
 * - Past Hero: glides smoothly down with frosted blur + hairline border (fixes Gui overlap!)
 * - Includes Capabilities mega-dropdown + Mobile numbered dark Fraunces drawer
 */
export function Navbar() {
  const { openModal } = useContactModal();
  const [pastHero, setPastHero] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoverCap, setHoverCap] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("home");
      if (!hero) {
        setPastHero(window.scrollY > 80);
        return;
      }
      setPastHero(hero.getBoundingClientRect().bottom < 90);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const previewProject = PROJECTS[hoverCap % PROJECTS.length];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          pastHero ? "translate-y-0" : "-translate-y-[120%]"
        }`}
      >
        <div className="border-b border-[#111013]/10 bg-[#F4F1EB]/88 backdrop-blur-xl">
          <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-4 sm:px-7">
            {/* Brand */}
            <Link
              href="#home"
              className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#111013]"
            >
              <span className="h-2 w-2 rounded-full bg-[#FF4D1F]" />
              {PROFILE.brand}
            </Link>

            {/* Center Frosted White Pill Nav */}
            <nav
              aria-label="Global navigation"
              className="relative hidden items-center gap-1 rounded-full border border-[#111013]/10 bg-white/90 px-2 py-1.5 shadow-sm md:flex"
            >
              <a
                href="#work"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#111013] transition hover:bg-[#F4F1EB]"
              >
                Work
              </a>

              {/* Capabilities Mega-Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setMegaOpen((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#111013] transition hover:bg-[#F4F1EB] cursor-pointer"
                >
                  Stack{" "}
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${
                      megaOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-1/2 top-11 w-[560px] -translate-x-1/2 overflow-hidden rounded-[22px] border border-[#111013]/10 bg-white p-4 shadow-[0_24px_60px_-20px_rgba(17,16,19,0.22)]"
                    >
                      <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-7 space-y-1">
                          {CAPABILITIES.map((cap, i) => (
                            <a
                              key={cap.id}
                              href="#capabilities"
                              onMouseEnter={() => setHoverCap(i)}
                              onClick={() => setMegaOpen(false)}
                              className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-left transition ${
                                hoverCap === i
                                  ? "bg-[#F4F1EB] text-[#111013]"
                                  : "text-[#666057] hover:text-[#111013]"
                              }`}
                            >
                              <div>
                                <p className="text-xs font-semibold">
                                  <span className="mr-2 font-mono text-[10px] text-[#FF4D1F]">
                                    {cap.index}
                                  </span>
                                  {cap.title}
                                </p>
                                <p className="text-[11px] text-[#666057]">
                                  {cap.tagline}
                                </p>
                              </div>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
                            </a>
                          ))}
                        </div>
                        <div className="col-span-5 flex flex-col justify-between rounded-2xl bg-[#F6D2C2]/45 p-3">
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-white">
                            <Image
                              src={previewProject.image}
                              alt={previewProject.title}
                              fill
                              sizes="220px"
                              className="object-cover"
                            />
                          </div>
                          <div className="mt-3">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF4D1F]">
                              Featured
                            </p>
                            <p className="font-display text-sm font-bold text-[#111013]">
                              {previewProject.title}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#about"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#111013] transition hover:bg-[#F4F1EB]"
              >
                About
              </a>
              <a
                href="#achievements"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#111013] transition hover:bg-[#F4F1EB]"
              >
                Journey
              </a>
              <a
                href="#labs"
                className="rounded-full px-3.5 py-1.5 text-xs font-medium text-[#111013] transition hover:bg-[#F4F1EB]"
              >
                Labs
              </a>
            </nav>

            {/* Right CTA */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <SplitPillButton
                  label="Let's talk"
                  variant="accent"
                  size="sm"
                  onClick={() => openModal("project")}
                />
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#111013]/15 bg-white text-[#111013] md:hidden cursor-pointer"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Dark Mobile Drawer w/ Numbered Fraunces Links (guiferreira.com) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#111013] p-6 text-[#F4F1EB]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9E978E]">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-5 py-5 font-serif text-4xl font-light text-[#F4F1EB] transition hover:text-[#FF4D1F]"
                >
                  <span className="font-mono text-xs text-[#FF4D1F]">
                    {item.num}
                  </span>
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openModal("internship");
                }}
                className="flex items-baseline gap-5 py-5 text-left font-serif text-4xl font-light text-[#FF4D1F] cursor-pointer"
              >
                <span className="font-mono text-xs text-[#FF4D1F]">05</span>
                Contact
              </button>
            </nav>

            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E978E]">
              {PROFILE.fullName} · {PROFILE.location}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
