"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import {
  Compass,
  Layers,
  PenTool,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ExperienceEntry } from "@/lib/content";
import { cn } from "@/lib/utils";

const ICONS: LucideIcon[] = [Sparkles, Layers, PenTool, Compass, Rocket];
const DOT_BORDERS = [
  "border-gold",
  "border-sage",
  "border-terracotta",
  "border-moss",
  "border-clay",
];
const DOT_FILLS = ["#C39A4A", "#91A889", "#C96F52", "#526B53", "#A84F3B"];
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
          stroke="#91A889"
          strokeOpacity="0.35"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {reducedMotion ? (
          <path
            d={PATH_D}
            stroke="#C96F52"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <motion.path
            d={PATH_D}
            stroke="#C96F52"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ pathLength: progress }}
          />
        )}
      </svg>

      <div className={cn("relative", isHome ? "space-y-10 md:space-y-0" : "space-y-6 md:space-y-0")}>
        {items.map((entry, index) => {
          const Icon = ICONS[index % ICONS.length];
          const highlight = variant === "resume" && index === 0;
          const dotFill = DOT_FILLS[index % DOT_FILLS.length];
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
                animate={{ color: active ? "#C96F52" : "#768076" }}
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
                    ? "rgba(201, 111, 82, 0.45)"
                    : "rgba(40, 52, 45, 0.10)",
                  boxShadow: active
                    ? "0 20px 40px rgba(40, 52, 45, 0.10)"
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
                          ? "border border-transparent bg-moss text-paper shadow-sm"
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
                    backgroundColor: active ? dotFill : "#F5EFE5",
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
                  <div className="flex flex-wrap items-start justify-between gap-4">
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
                    <Icon
                      className={cn(
                        "size-6",
                        highlight
                          ? "text-sand"
                          : index % 2 === 1
                            ? "text-moss"
                            : "text-terracotta",
                      )}
                      aria-hidden="true"
                    />
                  </div>
                )}

                {/* Resume carries the full text (summary + tags); the
                    Home variant is a compact teaser with just the
                    winding path, period, role and company above. */}
                {variant === "resume" ? (
                  <>
                    <p
                      className={cn(
                        "mt-5 max-w-3xl leading-7",
                        highlight ? "text-paper/70" : "text-muted-foreground",
                      )}
                    >
                      {entry.summary}
                    </p>
                    <div
                      className={cn(
                        "mt-6 flex flex-wrap gap-2 text-xs",
                        highlight ? "text-paper/75" : "text-moss",
                      )}
                    >
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className={cn(
                            "rounded-full px-3 py-1.5",
                            highlight
                              ? "border border-paper/20"
                              : "border border-moss/20",
                          )}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                ) : null}
              </motion.div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
