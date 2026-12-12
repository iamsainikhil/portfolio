"use client";

import { useEffect, useRef, useState } from "react";
import { fireCelebration } from "@/lib/confetti";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

// Gentle winding path across a 1200x36 viewBox: a true sine curve
// (three broad periods) sampled every 10 units, so joins are smooth
// instead of segmented cubic kinks. Matches the timeline winding
// paths elsewhere on the site.
const WAVE_PATH = (() => {
  let d = "M0 18";
  for (let x = 10; x <= 1200; x += 10) {
    const y = 18 + Math.sin((x / 1200) * Math.PI * 6) * 8;
    d += ` L${x} ${y.toFixed(2)}`;
  }
  return d;
})();

function statusFor(percent: number): string {
  if (percent >= 100) return "Finished. Nice read.";
  if (percent === 0) return "Ready when you are";
  if (percent < 15) return "Warming up";
  if (percent < 40) return "Getting into it";
  if (percent < 65) return "In the flow";
  if (percent < 85) return "Nearly there";
  return "Just a bit more";
}

/**
 * Reading progress for article pages: a smooth winding-path
 * ribbon fixed beneath the sticky header. The path draws itself
 * in a terracotta-to-gold-to-moss gradient as you scroll, the
 * status text narrates where you are in the piece, and reaching
 * the end finishes moss-green with a check and confetti. Wraps
 * the article content so useScroll can target it.
 */
export function ReadingProgress({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [percent, setPercent] = useState(0);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  const progress = reducedMotion ? scrollYProgress : smoothProgress;

  const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.round(clamp01(v) * 100);
    setPercent((prev) => (prev === next ? prev : next));
  });

  const finished = percent >= 100;
  const status = statusFor(percent);

  const celebratedRef = useRef(false);
  useEffect(() => {
    if (finished && !celebratedRef.current) {
      celebratedRef.current = true;
      void fireCelebration({ x: 0.5, y: 0.85 });
    }
  }, [finished]);

  return (
    <>
      <motion.div
        role="progressbar"
        aria-label={`Reading progress: ${status} ${percent}%`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={`${status} ${percent}%`}
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-24 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur"
      >
        <div className="mx-auto flex h-10 max-w-7xl items-center gap-4 px-6 lg:px-10">
          <motion.span
            key={status}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35 }}
            className={cn(
              "hidden w-44 shrink-0 font-mono text-[11px] font-medium uppercase tracking-[.18em] transition-colors sm:block",
              finished ? "text-moss" : "text-muted-foreground",
            )}
          >
            {status}
          </motion.span>

          <svg
            aria-hidden="true"
            viewBox="0 0 1200 36"
            preserveAspectRatio="none"
            className="h-9 min-w-0 flex-1"
            fill="none"
          >
            <defs>
              <linearGradient id="reading-gradient" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" style={{ stopColor: "var(--color-terracotta)" }} />
                <stop offset="55%" style={{ stopColor: "var(--color-gold)" }} />
                <stop offset="100%" style={{ stopColor: "var(--color-sage)" }} />
              </linearGradient>
            </defs>
            <path
              d={WAVE_PATH}
              strokeOpacity="0.35"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ stroke: "var(--color-sage)" }}
            />
            <motion.path
              d={WAVE_PATH}
              stroke="url(#reading-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: progress }}
            />
          </svg>

          <span
            className={cn(
              "flex min-w-16 items-center justify-end gap-1 font-mono text-xs font-medium transition-colors",
              finished ? "text-moss" : "text-muted-foreground",
            )}
          >
            {finished ? (
              <>
                <Check className="size-3.5" aria-hidden="true" />
                Done
              </>
            ) : (
              `${percent}%`
            )}
          </span>
        </div>
      </motion.div>
      <div ref={targetRef}>{children}</div>
    </>
  );
}
