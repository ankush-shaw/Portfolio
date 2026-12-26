"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/portfolio";

/**
 * Asymmetric 2x2 Process Bento (ashishtewari.in):
 * Alternates wide studio photos with crisp matte-black and pure-white narrow cards.
 */
export function ProcessSection() {
  return (
    <section className="draft-rails border-t border-[#111013]/10 bg-[#F4F1EB] py-24 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#666057]">
              How I Work
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] text-[#111013] sm:text-5xl">
              From rough sketch{" "}
              <span className="font-serif italic font-light text-[#FF4D1F]">
                to live URL.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#666057]">
            Practical, iterative engineering — keeping demos deployable and
            scope honest at every step.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {PROCESS_STEPS.map((item, idx) => {
            const isWide = item.variant === "photo";
            const colClass = isWide ? "lg:col-span-7" : "lg:col-span-5";
            const isDark = item.variant === "dark";

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08 }}
                className={`${colClass} relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-[22px] p-7 sm:min-h-[300px] sm:p-9 ${
                  isWide
                    ? "bg-[#111013] text-[#FFFAF5]"
                    : isDark
                    ? "bg-[#111013] text-[#F4F1EB]"
                    : "border border-[#111013]/10 bg-white text-[#111013]"
                }`}
              >
                {item.image && (
                  <>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111013]/88 via-[#111013]/45 to-[#111013]/20" />
                  </>
                )}

                <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className={isWide || isDark ? "text-[#FF6A3D]" : "text-[#FF4D1F]"}>
                    {item.step}
                  </span>
                  <span className={isWide || isDark ? "text-white/75" : "text-[#666057]"}>
                    {item.label}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 max-w-md text-sm leading-relaxed ${
                      isWide || isDark ? "text-white/85" : "text-[#524D45]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
