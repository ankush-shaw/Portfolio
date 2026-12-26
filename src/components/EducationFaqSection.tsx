"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Download } from "lucide-react";
import { toast } from "sonner";
import { EDUCATION, FAQS, PROFILE } from "@/data/portfolio";
import { useContactModal } from "./ContactModal";

/**
 * Education Résumé Ledger + FAQ Accordion (ashishtewari.in)
 */
export function EducationFaqSection() {
  const { openModal } = useContactModal();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const handleCV = () => {
    if (PROFILE.resumeUrl) {
      window.open(PROFILE.resumeUrl, "_blank", "noreferrer");
    } else {
      toast("Drop your PDF in /public/resume.pdf and update PROFILE.resumeUrl in src/data/portfolio.ts");
    }
  };

  return (
    <section className="draft-rails border-t border-[#111013]/10 bg-[#F4F1EB] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Education / Résumé Block */}
        <div className="grid gap-10 border-b border-[#111013]/12 pb-24 lg:grid-cols-12">
          <div className="rounded-[22px] bg-[#111013] p-8 text-[#F4F1EB] lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF6A3D]">
              Résumé Snapshot
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              B.Tech CSE student focused on{" "}
              <span className="font-serif italic font-light text-[#FF4D1F]">
                building real things.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#B5AEA4]">
              Available for software engineering, frontend/UI, and full-stack
              internships.
            </p>

            <button
              type="button"
              onClick={handleCV}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FF4D1F] px-5 py-2.5 text-xs font-semibold text-[#FFFAF5] transition hover:bg-white hover:text-[#111013] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Download CV
            </button>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E877E]">
              {PROFILE.resumeMeta} · {PROFILE.location}
            </p>
          </div>

          <dl className="divide-y divide-[#111013]/12 border-y border-[#111013]/12 lg:col-span-7">
            {EDUCATION.map((entry) => (
              <div
                key={entry.title}
                className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
              >
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF4D1F] sm:col-span-3">
                  {entry.label}
                </dt>
                <dd className="sm:col-span-6">
                  <p className="font-display text-lg font-bold text-[#111013]">
                    {entry.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#666057]">{entry.detail}</p>
                </dd>
                <dd className="font-mono text-[11px] text-[#666057] sm:col-span-3 sm:text-right">
                  {entry.period}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* FAQ Single-Open Accordion (active circle turns #ff4d1f!) */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-[22px] border border-[#111013]/10 bg-white p-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D1F]">
                FAQ
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#111013]">
                Questions,{" "}
                <span className="font-serif italic font-light text-[#FF4D1F]">
                  answered.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#666057]">
                Still curious about my projects, stack, or internship
                availability?
              </p>
              <button
                type="button"
                onClick={() => openModal("internship")}
                className="mt-6 rounded-full bg-[#111013] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F4F1EB] transition hover:bg-[#FF4D1F] cursor-pointer"
              >
                Write to me →
              </button>
            </div>
          </div>

          <div className="divide-y divide-[#111013]/12 border-y border-[#111013]/12 lg:col-span-8">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-lg font-semibold text-[#111013] sm:text-xl">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#FF4D1F] bg-[#FF4D1F] text-[#FFFAF5]"
                          : "border-[#111013]/20 text-[#111013]"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden pt-3 pr-10 text-sm leading-relaxed text-[#524D45]"
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
