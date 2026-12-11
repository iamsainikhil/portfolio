"use client";

import { useEffect, useRef } from "react";
import { fireCelebration } from "@/lib/confetti";

/**
 * Fires a one-time confetti burst when the reader reaches the
 * bottom of the page (used on project detail pages). Renders nothing.
 */
export function CompletionConfetti() {
  const firedRef = useRef(false);

  useEffect(() => {
    const check = () => {
      if (firedRef.current) return;
      const doc = document.documentElement;
      const atBottom =
        window.scrollY + window.innerHeight >= doc.scrollHeight - 120;
      if (atBottom) {
        firedRef.current = true;
        void fireCelebration({ x: 0.5, y: 0.85 });
      }
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return null;
}
