"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { X, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { PROFILE } from "@/data/portfolio";

type ModalMode = "project" | "internship";

interface ContactModalCtx {
  openModal: (mode?: ModalMode) => void;
}

const Ctx = createContext<ContactModalCtx>({ openModal: () => {} });

export function useContactModal() {
  return useContext(Ctx);
}

/**
 * Split-panel dual-mode Contact / Internship modal (guiferreira.com `dialog.cform`):
 * Dark left panel w/ pill toggle & cropped accent signature + warm paper right panel
 * w/ underline-only inputs and Escape dismiss.
 */
export function ContactModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<ModalMode>("project");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    org: "",
    roleOrScope: "",
    message: "",
  });

  const openModal = (nextMode: ModalMode = "project") => {
    setMode(nextMode);
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", onBackdrop);
    return () => dialog.removeEventListener("click", onBackdrop);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success(`Copied ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    toast.success("Message captured! (Wire Resend/Formspree for live inbox delivery)");
    setForm({ name: "", email: "", org: "", roleOrScope: "", message: "" });
    closeModal();
  };

  return (
    <Ctx.Provider value={{ openModal }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-label="Contact Ankush Shaw"
        className="contact-dialog m-auto w-[min(94vw,60rem)] overflow-hidden rounded-[24px] bg-transparent p-0 shadow-[0_32px_96px_rgba(0,0,0,0.55)]"
      >
        <div className="grid md:grid-cols-12">
          {/* Left Obsidian Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#111013] p-7 text-[#F4F1EB] sm:p-9 md:col-span-5">
            <div>
              {/* Dual Mode Segmented Pill */}
              <div className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
                {(["project", "internship"] as ModalMode[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] transition cursor-pointer ${
                      mode === m
                        ? "bg-[#FF4D1F] text-[#FFFAF5]"
                        : "text-[#A7A096] hover:text-white"
                    }`}
                  >
                    {m === "project" ? "Project" : "Internship"}
                  </button>
                ))}
              </div>

              <h2 className="mt-7 font-display text-3xl font-bold uppercase leading-[0.95] tracking-tight sm:text-4xl">
                {mode === "project" ? (
                  <>
                    Let&apos;s build{" "}
                    <span className="font-serif italic font-normal lowercase text-[#FF4D1F]">
                      together.
                    </span>
                  </>
                ) : (
                  <>
                    Hire for{" "}
                    <span className="font-serif italic font-normal lowercase text-[#FF4D1F]">
                      impact.
                    </span>
                  </>
                )}
              </h2>

              <p className="mt-4 text-xs leading-relaxed text-[#B5AEA4]">
                {mode === "project"
                  ? "Share a brief about your website, dashboard, Web3 experiment, or hackathon idea."
                  : "Looking for a curious B.Tech CSE student for software, frontend, or full-stack internships."}
              </p>

              <button
                type="button"
                onClick={copyEmail}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[11px] text-[#F4F1EB] transition hover:border-[#FF4D1F] hover:text-[#FF4D1F] cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {PROFILE.email}
              </button>
            </div>

            {/* Giant cropped watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none mt-10 select-none font-serif text-6xl italic leading-none text-[#FF4D1F]/80 md:-mb-12"
            >
              Ankush
            </div>
          </div>

          {/* Right Warm Paper Form Panel */}
          <form
            onSubmit={handleSubmit}
            className="relative flex flex-col justify-between bg-[#F4F1EB] p-7 text-[#111013] sm:p-9 md:col-span-7"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#111013]/20 text-[#111013] transition hover:bg-[#111013] hover:text-[#F4F1EB] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-6 pt-6">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#666057]">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full border-b border-[#111013]/25 bg-transparent pb-2.5 text-sm text-[#111013] placeholder:text-[#9A9389] focus:border-[#FF4D1F] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#666057]">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full border-b border-[#111013]/25 bg-transparent pb-2.5 text-sm text-[#111013] placeholder:text-[#9A9389] focus:border-[#FF4D1F] focus:outline-none"
                />
              </div>

              {mode === "internship" && (
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#666057]">
                      Company / Team
                    </label>
                    <input
                      type="text"
                      placeholder="Organization"
                      value={form.org}
                      onChange={(e) => setForm({ ...form, org: e.target.value })}
                      className="mt-1.5 w-full border-b border-[#111013]/25 bg-transparent pb-2.5 text-sm text-[#111013] placeholder:text-[#9A9389] focus:border-[#FF4D1F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#666057]">
                      Role Type
                    </label>
                    <input
                      type="text"
                      placeholder="Frontend / Full-Stack"
                      value={form.roleOrScope}
                      onChange={(e) =>
                        setForm({ ...form, roleOrScope: e.target.value })
                      }
                      className="mt-1.5 w-full border-b border-[#111013]/25 bg-transparent pb-2.5 text-sm text-[#111013] placeholder:text-[#9A9389] focus:border-[#FF4D1F] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#666057]">
                  Message
                </label>
                <textarea
                  rows={3}
                  placeholder={
                    mode === "project"
                      ? "Tell me briefly about what you're building..."
                      : "Share the team, role, or timeline..."
                  }
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="mt-1.5 w-full resize-none border-b border-[#111013]/25 bg-transparent pb-2.5 text-sm text-[#111013] placeholder:text-[#9A9389] focus:border-[#FF4D1F] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#666057]">
                ESC to close
              </span>
              <button
                type="submit"
                className="group rounded-full bg-[#FF4D1F] px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFAF5] transition hover:bg-[#111013] cursor-pointer"
              >
                <span className="relative inline-block overflow-hidden leading-[1.2]">
                  <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    Send message →
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-full block w-full transition-transform duration-300 ease-out group-hover:-translate-y-full"
                  >
                    Send message →
                  </span>
                </span>
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
