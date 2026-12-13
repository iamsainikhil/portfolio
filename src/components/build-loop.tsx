"use client";

import { useEffect, useState } from "react";
import {
  FileText,
  FlaskConical,
  Layers,
  Pause,
  Play,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Spec → Ship stage cycler for the Home sage band. Bone/sand tokens
// read on moss in both modes; fills stay opaque (line behind cards).

interface BuildStage {
  id: string;
  step: string;
  label: string;
  short: string;
  icon: LucideIcon;
  /** CSS colour for the readout dot (site token var). */
  accent: string;
  summary: string;
  detail: string;
}

const BUILD_STAGES: BuildStage[] = [
  {
    id: "spec",
    step: "01",
    label: "Spec & Intent",
    short: "Intent",
    icon: FileText,
    accent: "var(--color-sage)",
    summary:
      "Frame the real user problem and success metric before touching code.",
    detail: "RFCs, crisp problem statements, and AI-ready context.",
  },
  {
    id: "architect",
    step: "02",
    label: "Architect",
    short: "Architect",
    icon: Layers,
    accent: "var(--color-sand)",
    summary:
      "Design simple, resilient boundaries that evolve cleanly with the product.",
    detail: "ADRs, modular UI systems, clean APIs, and predictable state flows.",
  },
  {
    id: "measure",
    step: "03",
    label: "Measure",
    short: "Measure",
    icon: FlaskConical,
    accent: "var(--color-gold)",
    summary:
      "Validate assumptions with real users and instrumentation instead of guesswork.",
    detail: "A/B tests, conversion funnels, latency budgets, and telemetry.",
  },
  {
    id: "ship",
    step: "04",
    label: "Ship & Automate",
    short: "Ship",
    icon: Rocket,
    accent: "var(--color-terracotta)",
    summary:
      "Deliver fast, harden edge cases, and automate repetitive loops with AI agents.",
    detail: "Agent skills, MCP tools, CI checks, and calm production rollouts.",
  },
];

export function BuildLoop() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Autoplay unless reduced-motion.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setActiveStageIdx((prev) => (prev + 1) % BUILD_STAGES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const activeStage = BUILD_STAGES[activeStageIdx];

  const handleSelectStage = (idx: number) => {
    setActiveStageIdx(idx);
    setIsPlaying(false);
  };

  return (
    <div className="text-bone">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bone/60">
            Spec to Ship
          </span>
          <span className="text-[11px] italic text-sand">
            {activeStage.step} / 04
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "Pause ambient loop" : "Play ambient loop"}
          aria-pressed={isPlaying}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-bone/25 bg-bone/10 px-2.5 py-1 text-[11px] font-medium text-bone transition-colors hover:border-bone/50"
        >
          {isPlaying ? (
            <Pause className="h-3 w-3 text-sand" />
          ) : (
            <Play className="h-3 w-3 text-sand" />
          )}
        </button>
      </div>

      <div className="relative mt-4 grid grid-cols-4 gap-1.5 sm:gap-2">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-4 right-4 top-1/2 z-0 h-4 w-[calc(100%-2rem)] -translate-y-1/2 overflow-visible"
        >
          <line
            x1="0%"
            y1="50%"
            x2="100%"
            y2="50%"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            style={{ stroke: "var(--border)" }}
          />
          <line
            x1="0%"
            y1="50%"
            x2={`${(activeStageIdx / (BUILD_STAGES.length - 1)) * 100}%`}
            y2="50%"
            strokeWidth="2"
            className="transition-all duration-500 ease-out"
            style={{ stroke: "var(--color-sand)" }}
          />
        </svg>

        {BUILD_STAGES.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = idx === activeStageIdx;
          const isPast = idx < activeStageIdx;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => handleSelectStage(idx)}
              aria-pressed={isActive}
              className={cn(
                "group relative z-10 flex flex-col items-center justify-center rounded-md border px-2 py-2.5 text-center transition-all duration-300",
                isActive
                  ? "border-bone bg-bone text-[#28342d] shadow-sm"
                  : isPast
                    ? "border-bone/30 bg-[#7c8e7a] text-bone dark:bg-[#505951]"
                    : "border-bone/20 bg-[#5b725b] text-bone/80 hover:border-bone/40 hover:bg-[#637963] dark:bg-[#222f27] dark:hover:bg-[#2e3931]",
              )}
            >
              <div
                className={cn(
                  "mb-1 flex h-6 w-6 items-center justify-center rounded-md transition-colors",
                  isActive ? "bg-ink/10" : "bg-bone/10 text-sand",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
              <span className="text-[11px] font-semibold leading-tight tracking-tight">
                {stage.short}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-2.5 flex min-h-[96px] flex-col rounded-md border border-bone/20 bg-bone/10 px-4 py-3.5 transition-all duration-300">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-bone">
            {activeStage.label}
          </p>
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: activeStage.accent }}
          />
        </div>
        <p className="mt-1.5 text-[12px] leading-relaxed text-bone/80">
          {activeStage.summary}
        </p>
        <p className="mt-auto pt-2.5 text-[11px] font-medium text-sand">
          {activeStage.detail}
        </p>
      </div>
    </div>
  );
}
