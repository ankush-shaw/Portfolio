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
import { useScrollLock } from "@/lib/useScrollLock";

type ModalMode = "project" | "internship";

interface ContactModalCtx {
  openModal: (mode?: ModalMode, prefillRole?: string) => void;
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
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ModalMode>("project");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);

  useScrollLock(isOpen);
  const [form, setForm] = useState({
    name: "",
    email: "",
    org: "",
    roleOrScope: "",
    message: "",
  });

  const openModal = (nextMode: ModalMode = "project", prefillRole?: string) => {
    setMode(nextMode);
    setForm((prev) => ({
      ...prev,
      roleOrScope: prefillRole ?? "",
    }));
    setIsOpen(true);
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
    const onClose = () => setIsOpen(false);
    dialog.addEventListener("click", onBackdrop);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("click", onBackdrop);
      dialog.removeEventListener("close", onClose);
    };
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }

    const subject =
      mode === "internship"
        ? `Internship inquiry from ${form.name}${form.org ? ` (${form.org})` : ""}`
        : `Project inquiry from ${form.name}`;

    const fullBody = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.org ? `Company / Team: ${form.org}` : null,
      form.roleOrScope ? `Role / Scope: ${form.roleOrScope}` : null,
      "",
      form.message,
    ]
      .filter((l) => l !== null)
      .join("\n");

    const web3Key = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    // 1. Live API delivery when NEXT_PUBLIC_WEB3FORMS_KEY is configured
    if (web3Key) {
      try {
        setSending(true);
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3Key,
            subject,
            from_name: form.name,
            email: form.email,
            replyto: form.email,
            botcheck: "",
            message: fullBody,
          }),
        });
        const data = (await res.json()) as { success?: boolean };
        if (data.success) {
          toast.success("Message sent");
          setForm({ name: "", email: "", org: "", roleOrScope: "", message: "" });
          closeModal();
          return;
        }
      } catch {
        // Fall through cleanly to mailto launch
      } finally {
        setSending(false);
      }
    }

    // 2. Immediate working fallback: opens real email draft addressed to Ankush
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(fullBody)}`;
    window.location.href = mailtoUrl;
    toast.success(`Opening your email app to message ${PROFILE.email}`);
    setForm({ name: "", email: "", org: "", roleOrScope: "", message: "" });
    closeModal();
  };

  return (
    <Ctx.Provider value={{ openModal }}>
      {children}

      <dialog
        ref={dialogRef}
        data-lenis-prevent
        aria-label="Contact Ankush Shaw"
        className="contact-dialog m-auto w-[min(94vw,60rem)] overflow-hidden overscroll-contain rounded-[24px] bg-transparent p-0 shadow-[0_32px_96px_rgba(0,0,0,0.55)]"
      >
        <div className="grid md:grid-cols-12">
          {/* Left Obsidian Panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-ink p-7 text-paper sm:p-9 md:col-span-5">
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
                        ? "bg-acc text-acc-fg"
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
                    <span className="font-serif italic font-normal lowercase text-acc">
                      together.
                    </span>
                  </>
                ) : (
                  <>
                    Hire for{" "}
                    <span className="font-serif italic font-normal lowercase text-acc">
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
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 font-mono text-[11px] text-paper transition hover:border-acc hover:text-acc cursor-pointer"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#10B981]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {PROFILE.email}
              </button>
            </div>

            {/* Clean unclipped signature wordmark */}
            <div
              aria-hidden="true"
              className="pointer-events-none mt-10 select-none font-serif text-5xl italic leading-none text-acc/85 sm:text-6xl"
            >
              Ankush
            </div>
          </div>

          {/* Right Warm Paper Form Panel */}
          <form
            onSubmit={handleSubmit}
            className="relative flex flex-col justify-between bg-paper p-7 text-ink sm:p-9 md:col-span-7"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:bg-ink hover:text-paper cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="space-y-6 pt-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1.5 w-full border-b border-ink/25 bg-transparent pb-2.5 text-sm text-ink placeholder:text-[#9A9389] focus:border-acc-text focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full border-b border-ink/25 bg-transparent pb-2.5 text-sm text-ink placeholder:text-[#9A9389] focus:border-acc-text focus:outline-none"
                />
              </div>

              {mode === "project" && (
                <div>
                  <label
                    htmlFor="contact-scope"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
                  >
                    Inquiry Type
                  </label>
                  <input
                    id="contact-scope"
                    name="scope"
                    type="text"
                    placeholder="Full-Stack Build / Collaboration"
                    value={form.roleOrScope}
                    onChange={(e) =>
                      setForm({ ...form, roleOrScope: e.target.value })
                    }
                    className="mt-1.5 w-full border-b border-ink/25 bg-transparent pb-2.5 text-sm text-ink placeholder:text-[#9A9389] focus:border-acc-text focus:outline-none"
                  />
                </div>
              )}

              {mode === "internship" && (
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
                    >
                      Company / Team
                    </label>
                    <input
                      id="contact-org"
                      name="org"
                      type="text"
                      placeholder="Organization"
                      value={form.org}
                      onChange={(e) => setForm({ ...form, org: e.target.value })}
                      className="mt-1.5 w-full border-b border-ink/25 bg-transparent pb-2.5 text-sm text-ink placeholder:text-[#9A9389] focus:border-acc-text focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-role"
                      className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
                    >
                      Role Type
                    </label>
                    <input
                      id="contact-role"
                      name="role"
                      type="text"
                      placeholder="Frontend / Full-Stack"
                      value={form.roleOrScope}
                      onChange={(e) =>
                        setForm({ ...form, roleOrScope: e.target.value })
                      }
                      className="mt-1.5 w-full border-b border-ink/25 bg-transparent pb-2.5 text-sm text-ink placeholder:text-[#9A9389] focus:border-acc-text focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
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
                  className="mt-1.5 w-full resize-none border-b border-ink/25 bg-transparent pb-2.5 text-sm text-ink placeholder:text-[#9A9389] focus:border-acc-text focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-mute">
                ESC to close
              </span>
              <button
                type="submit"
                disabled={sending}
                className="group rounded-full bg-acc px-6 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-acc-fg transition hover:bg-ink hover:text-paper disabled:opacity-60 cursor-pointer"
              >
                <span className="relative inline-block overflow-hidden leading-[1.2]">
                  <span className="block transition-transform duration-300 ease-out group-hover:-translate-y-full">
                    {sending ? "Sending…" : "Send message →"}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-full block w-full transition-transform duration-300 ease-out group-hover:-translate-y-full"
                  >
                    {sending ? "Sending…" : "Send message →"}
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
