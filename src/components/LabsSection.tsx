"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { LABS } from "@/data/portfolio";

/**
 * Labs & Concept Explorations — Dot-matrix cards (jab.dev)
 */
export function LabsSection() {
  return (
    <section
      id="labs"
      className="border-t border-[#111013]/10 bg-[#ECE7DC] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#666057]">
              Labs &amp; Concepts
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.04em] text-[#111013] sm:text-5xl">
              Explorations in{" "}
              <span className="font-serif italic font-light text-[#FF4D1F]">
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
            <motion.div
              key={lab.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group dot-matrix-light relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[22px] border border-[#111013]/12 bg-[#F7F4EE] p-6 transition hover:border-[#FF4D1F]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#111013]/12 bg-white px-3 py-1 font-mono text-[10px] font-medium text-[#111013]">
                    <FlaskConical className="h-3 w-3 text-[#FF4D1F]" />
                    {lab.badge}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#666057]">
                    {lab.index}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#111013]">
                  {lab.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#524D45]">
                  {lab.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#111013]/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {lab.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#524D45]"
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
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111013] transition hover:text-[#FF4D1F]"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#666057]">
                    {lab.status}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
