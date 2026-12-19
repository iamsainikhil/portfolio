"use client";

import { useEffect } from "react";

/**
 * Scroll to the element named by the URL hash once, on mount.
 *
 * A plain `<Link href="/projects">` from a detail page is a push
 * navigation, so Next scrolls to the top. Detail pages instead link
 * back with a hash (`/projects#project-<id>`); this hook lands the
 * reader on the card they opened. Retried once shortly after mount
 * because card artwork can still be settling (MacBook frame images
 * have no intrinsic height until loaded); a user scroll in between
 * cancels the retry.
 */
export function useHashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.length < 2) return;

    let target: HTMLElement | null = null;
    try {
      target = document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      return;
    }
    if (!target) return;

    const scrollToTarget = () => {
      if (window.location.hash === hash) {
        target?.scrollIntoView({ block: "start" });
      }
    };

    const frame = requestAnimationFrame(scrollToTarget);
    const retry = window.setTimeout(scrollToTarget, 700);
    const cancel = () => window.clearTimeout(retry);
    window.addEventListener("wheel", cancel, { once: true, passive: true });
    window.addEventListener(
      "touchmove",
      cancel,
      { once: true, passive: true },
    );

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(retry);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchmove", cancel);
    };
  }, []);
}
