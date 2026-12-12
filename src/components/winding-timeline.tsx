"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import type { ExperienceEntry } from "@/lib/content";
import { cn } from "@/lib/utils";

const DOT_BORDERS = [
  "border-gold",
  "border-sage",
  "border-terracotta",
  "border-moss",
  "border-clay",
];
const DOT_FILLS = ["#C39A4A", "#91A889", "#C96F52", "#526B53", "#A84F3B"];
/** Dark-mode dot fills: the same hues retuned to the dark accents. */
const DOT_FILLS_DARK = ["#D9B36A", "#76AB89", "#E07356", "#8CC4A1", "#EB866B"];
const PATH_D =
  "M26 0C75 75 16 131 55 196C88 252 16 309 47 370C79 431 15 496 51 700";

interface WindingTimelineProps {
  items: ExperienceEntry[];
  variant: "home" | "resume";
}

/**
 * Winding-path timeline shared by Home and Resume.
 *
 * As the reader scrolls, a terracotta line draws itself along the
 * winding SVG path in sync with scroll progress (useScroll on the
 * container). Each role activates as it crosses the centre of the
 * viewport: its period label turns terracotta, its dot fills, and
 * its card gains an accent border/shadow. activated roles STAY
 * highlighted (and visible) for the rest of the page session:
 * entrance animation runs once, and highlights are latched in state
 * rather than tied to the in-view band, so nothing disappears as
 * you scroll past. Reduced-motion users get the full static path.
 */
export function WindingTimeline({ items, variant }: WindingTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activated, setActivated] = useState<ReadonlySet<number>>(new Set());
  // The scroll animations below set colours from JS, so they cannot
  // ride the CSS tokens; track the theme (live, via class observer)
  // and pick the matching hex/rgba steps.
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.6"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const activate = (index: number) =>
    setActivated((prev) =>
      prev.has(index) ? prev : new Set(prev).add(index),
    );

  const isHome = variant === "home";

  return (
    <div ref={containerRef} className="relative">
      {/* Winding line: pale base track + scroll-drawn progress overlay */}
      <svg
        aria-hidden="true"
        preserveAspectRatio="none"
        viewBox="0 0 96 700"
        fill="none"
        className={
          isHome
            ? "absolute left-[22px] top-5 hidden h-[calc(100%-40px)] w-24 md:block"
            : "absolute left-[23px] top-8 hidden h-[calc(100%-64px)] w-28 md:block"
        }
      >
        <path
          d={PATH_D}
          stroke={isDark ? "#76AB89" : "#91A889"}
          strokeOpacity="0.35"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {reducedMotion ? (
          <path
            d={PATH_D}
            stroke={isDark ? "#E07356" : "#C96F52"}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <motion.path
            d={PATH_D}
            stroke={isDark ? "#E07356" : "#C96F52"}
            strokeWidth="3"
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
        )}
      </svg>

      <div className={cn("relative", isHome ? "space-y-10 md:space-y-0" : "space-y-6 md:space-y-0")}>
        {items.map((entry, index) => {
          const highlight = variant === "resume" && index === 0;
          // On Resume the activated dot fills with its card's own
          // background (moss highlight / paper / cream alternating),
          // so the marker reads as a punched-out ring of the card.
          const cardBg = highlight
            ? isDark
              ? "#18251d"
              : "var(--color-moss)"
            : index % 2 === 1
              ? "var(--color-paper)"
              : "var(--color-cream)";
          const dotFills = isDark ? DOT_FILLS_DARK : DOT_FILLS;
          const dotFill =
            variant === "resume"
              ? cardBg
              : dotFills[index % dotFills.length];
          const active = activated.has(index);

          return (
            <motion.article
              key={`${entry.company}-${entry.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "relative grid gap-5 md:items-start",
                isHome
                  ? cn("md:grid-cols-[150px_1fr] md:pl-36", index > 0 && "md:pt-16")
                  : cn(
                      "md:grid-cols-[170px_1fr] md:pl-40",
                      index > 0 && "pt-6 md:pt-16",
                    ),
              )}
            >
              {/* Centre-band trigger: latches this role as highlighted */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                onViewportEnter={() => activate(index)}
                viewport={{ margin: "-45% 0px -45% 0px" }}
              />

              <motion.div
                animate={{
                  color: active
                    ? isDark
                      ? "#E07356"
                      : "#C96F52"
                    : isDark
                      ? "#7D857F"
                      : "#768076",
                }}
                transition={{ duration: 0.4 }}
                className={cn(
                  "font-mono text-xs",
                  isHome ? "pt-1" : "pt-2",
                )}
              >
                {entry.period}
              </motion.div>

              <motion.div
                animate={{
                  borderColor: active
                    ? isDark
                      ? "rgba(224, 115, 86, 0.45)"
                      : "rgba(201, 111, 82, 0.45)"
                    : highlight && isDark
                      ? "rgba(59, 89, 70, 0.9)"
                      : isDark
                        ? "rgba(243, 239, 230, 0.10)"
                        : "rgba(40, 52, 45, 0.10)",
                  boxShadow: active
                    ? isDark
                      ? "0 10px 30px rgba(0, 0, 0, 0.45)"
                      : "0 20px 40px rgba(40, 52, 45, 0.10)"
                    : "0 0 0 rgba(40, 52, 45, 0)",
                }}
                transition={{ duration: 0.5 }}
                className={cn(
                  "relative transition hover:-translate-y-1",
                  isHome
                    ? cn(
                        "rounded-[1.5rem] p-7",
                        index === 0
                          ? "border border-transparent bg-paper shadow-sm"
                          : "border bg-cream",
                      )
                    : cn(
                        "rounded-[1.75rem] p-8",
                        highlight
                          ? "border border-transparent bg-moss text-bone shadow-sm dark:border-[#3b5946] dark:bg-[#18251d]"
                          : index % 2 === 1
                            ? "border bg-paper"
                            : "border bg-cream",
                      ),
                )}
              >
                <motion.span
                  aria-hidden="true"
                  animate={{
                    scale: active ? 1.3 : 1,
                    backgroundColor: active
                      ? dotFill
                      : "var(--color-cream)",
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className={cn(
                    "absolute top-9 hidden h-5 w-5 rounded-full border-4 bg-cream md:block",
                    isHome ? "-left-[121px]" : "-left-[132px]",
                    DOT_BORDERS[index % DOT_BORDERS.length],
                  )}
                />

                {isHome ? (
                  <h3 className="font-display text-2xl font-bold text-ink">
                    {entry.role} · {entry.company}
                  </h3>
                ) : (
                  <div>
                      <div
                        className={cn(
                          "mb-3 font-mono text-[10px] uppercase tracking-widest",
                          highlight ? "text-sand" : "text-muted-foreground",
                        )}
                      >
                        {entry.company}
                      </div>
                      <h3
                        className={cn(
                          "font-display text-3xl font-bold",
                          !highlight && "text-ink",
                        )}
                      >
                        {entry.role}
                      </h3>
                  </div>
                )}

                {/* Resume carries the full text as bullets; the Home
                    variant stays a compact teaser (no body copy). */}
                {variant === "resume" ? (
                  <ul className="mt-5 max-w-3xl space-y-2.5">
                    {entry.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className={cn(
                          "flex gap-3 leading-7",
                          highlight
                            ? "text-bone/70"
                            : "text-muted-foreground",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full",
                            highlight ? "bg-sand" : "bg-terracotta",
                          )}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </motion.div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
