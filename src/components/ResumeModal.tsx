"use client";

import { useContext, useEffect, useRef, useState, createContext, type ReactNode } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useScrollLock } from "@/lib/useScrollLock";

interface ResumeModalCtx {
  openResume: () => void;
}

const Ctx = createContext<ResumeModalCtx>({ openResume: () => {} });

export function useResumeModal() {
  return useContext(Ctx);
}

/**
 * In-Page Résumé PDF Preview Modal
 * Recruiters can preview Ankush's real PDF inline, open in a new tab, or download in 1 click
 * without losing their place on the portfolio.
 */
export function ResumeModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useScrollLock(isOpen);

  const openResume = () => {
    setIsOpen(true);
    dialogRef.current?.showModal();
  };

  const closeResume = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    const onClose = () => setIsOpen(false);
    dialog.addEventListener("click", onBackdrop);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("click", onBackdrop);
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  const resumeUrl = PROFILE.resumeUrl || "/Ankush_Shaw_Resume.pdf";

  return (
    <Ctx.Provider value={{ openResume }}>
      {children}

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-label="Ankush Shaw Résumé Preview"
        className="contact-dialog m-auto h-[min(90vh,860px)] w-[min(95vw,58rem)] overflow-hidden overscroll-contain rounded-[24px] bg-ink p-0 text-paper shadow-[0_32px_96px_rgba(0,0,0,0.65)]"
      >
        <div className="flex h-full flex-col">
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-ink px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-acc text-acc-fg">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-bold leading-tight text-paper sm:text-base">
                  {PROFILE.fullName} — Résumé
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75">
                  {PROFILE.resumeMeta}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-paper transition hover:border-acc hover:text-acc"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Open tab</span>
              </a>
              <a
                href={resumeUrl}
                download="Ankush_Shaw_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded-full bg-acc px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-acc-fg transition hover:bg-acc-soft"
              >
                <Download className="h-3.5 w-3.5" /> Download PDF
              </a>
              <button
                type="button"
                onClick={closeResume}
                aria-label="Close résumé preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-paper/80 transition hover:border-acc hover:text-acc cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer (lazy-mounted only when opened -> saves 280 KB + PDF viewer TBT on load!) */}
          <div className="relative flex-1 bg-[#1a1e18]">
            {isOpen && (
              <iframe
                src={`${resumeUrl}#toolbar=1&view=FitH`}
                title="Ankush Shaw Résumé PDF"
                className="h-full w-full border-0"
              />
            )}
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
