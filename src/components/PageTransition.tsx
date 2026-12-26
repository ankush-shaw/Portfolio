"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";

type Phase = "idle" | "covering" | "revealing";

function getTransitionLabel(pathname: string): string {
  if (pathname === "/") return "HOME";
  if (pathname === "/work") return "PROJECT ARCHIVE";
  if (pathname.startsWith("/work/")) {
    const slug = pathname.replace("/work/", "").replace(/\/$/, "");
    return slug.replace(/-/g, " ").toUpperCase();
  }
  return "LOADING";
}

/**
 * Global Cinematic Acid-Lime + Obsidian Curtain Sweep for route navigations
 * (e.g. `/` -> `/work/[slug]`, `/work`, back to `/`).
 * Automatically intercepts same-origin route links while leaving `#hash` scroll links alone.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("CASE STUDY");

  const phaseRef = useRef<Phase>("idle");
  const pendingPathRef = useRef<string | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  const resetScrollTop = () => {
    if (typeof window === "undefined") return;
    const lenis = window.__lenis;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(0, { immediate: true, force: true });
      lenis.start();
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  // Reveal curtain smoothly once the new route pathname actually mounts
  useEffect(() => {
    if (phaseRef.current !== "covering") return;
    if (!pendingPathRef.current || pathname === pendingPathRef.current) {
      pendingPathRef.current = null;
      resetScrollTop();
      const revealTimer = setTimeout(() => {
        resetScrollTop();
        phaseRef.current = "revealing";
        setPhase("revealing");
        const idleTimer = setTimeout(() => {
          window.__lenis?.resize();
          window.__lenis?.start();
          phaseRef.current = "idle";
          setPhase("idle");
        }, 420);
        timersRef.current.push(idleTimer);
      }, 90);
      timersRef.current.push(revealTimer);
    }
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href") ?? "";
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      if (phaseRef.current !== "idle") {
        e.preventDefault();
        return;
      }

      e.preventDefault();
      clearTimers();

      const destHref = `${url.pathname}${url.search}${url.hash}`;
      pendingPathRef.current = url.pathname;
      phaseRef.current = "covering";
      setLabel(getTransitionLabel(url.pathname));
      setPhase("covering");

      const pushTimer = setTimeout(() => {
        router.push(destHref);
      }, 280);

      // Failsafe: never leave curtain stuck if navigation is cancelled
      const safetyTimer = setTimeout(() => {
        if (phaseRef.current === "covering") {
          pendingPathRef.current = null;
          window.__lenis?.resize();
          window.__lenis?.start();
          phaseRef.current = "revealing";
          setPhase("revealing");
          const idleTimer = setTimeout(() => {
            phaseRef.current = "idle";
            setPhase("idle");
          }, 420);
          timersRef.current.push(idleTimer);
        }
      }, 1500);

      timersRef.current.push(pushTimer, safetyTimer);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.__lenis?.start();
      clearTimers();
    };
  }, [router]);

  if (phase === "idle") return null;

  const isCovering = phase === "covering";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[120] overflow-hidden"
    >
      {/* Layer 1: Electric Acid-Lime Leading Curtain */}
      <motion.div
        initial={{ scaleY: isCovering ? 0 : 1 }}
        animate={{ scaleY: isCovering ? 1 : 0 }}
        transition={{
          duration: isCovering ? 0.28 : 0.34,
          delay: isCovering ? 0 : 0.06,
          ease: [0.76, 0, 0.24, 1],
        }}
        style={{
          transformOrigin: isCovering ? "bottom center" : "top center",
        }}
        className="absolute inset-0 bg-acc"
      />

      {/* Layer 2: Carbon Obsidian Inner Curtain + Destination Stamp */}
      <motion.div
        initial={{ scaleY: isCovering ? 0 : 1 }}
        animate={{ scaleY: isCovering ? 1 : 0 }}
        transition={{
          duration: isCovering ? 0.3 : 0.32,
          delay: isCovering ? 0.055 : 0,
          ease: [0.76, 0, 0.24, 1],
        }}
        style={{
          transformOrigin: isCovering ? "bottom center" : "top center",
        }}
        className="absolute inset-0 flex flex-col items-center justify-center bg-ink text-paper"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: isCovering ? 1 : 0, y: isCovering ? 0 : -12 }}
          transition={{ duration: 0.2, delay: isCovering ? 0.14 : 0 }}
          className="flex items-center gap-3 px-6 text-center"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-acc shadow-[0_0_18px_var(--acc)]" />
          <span className="font-display text-2xl font-bold uppercase tracking-[-0.03em] sm:text-4xl">
            {label}
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
