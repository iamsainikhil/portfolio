"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

// three.js (via the R3F scene) only ever loads on the client, in its
// own async chunk, see revamp plan §1.4. `ssr: false` is valid here
// because this wrapper is a Client Component (Next.js lazy-loading docs).
const HeroWebGLScene = dynamic(() => import("./hero-webgl-scene"), {
  ssr: false,
});

/**
 * Eligibility-gated WebGL hero blob. Renders nothing (the static SVG/CSS
 * decorations remain as the visual) when any of these hold:
 * reduced motion, coarse pointer / small screen, no WebGL support,
 * hero off-screen, or tab hidden.
 */
export function HeroWebGL({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [eligible, setEligible] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const smallScreen = window.innerWidth < 768;
    if (coarse || smallScreen) return;

    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      if (!gl) return;
    } catch {
      return;
    }
    setEligible(true);
  }, [reducedMotion]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const active = eligible && inView && !tabHidden && !reducedMotion;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("hero-webgl pointer-events-none absolute inset-0 z-[5]", className)}
    >
      {active ? <HeroWebGLScene active={active} /> : null}
    </div>
  );
}
