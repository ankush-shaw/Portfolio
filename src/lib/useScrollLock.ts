"use client";

import { useEffect } from "react";

let lockCount = 0;

export function lockPageScroll() {
  if (typeof document === "undefined") return;
  lockCount += 1;
  if (lockCount === 1) {
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();
  }
}

export function unlockPageScroll() {
  if (typeof document === "undefined") return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    window.__lenis?.resize();
    window.__lenis?.start();
  }
}

/**
 * Ref-counted scroll lock that pauses both native scroll and Lenis smooth scroll
 * while a modal, command palette, or full-screen drawer is open.
 */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    lockPageScroll();
    return () => {
      unlockPageScroll();
    };
  }, [locked]);
}
