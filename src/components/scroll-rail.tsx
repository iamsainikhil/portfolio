"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Horizontal snap rail for the home sections on mobile. The scroll
 * container is a native overflow-x region (swipe, trackpad, keyboard
 * when focused); the controls below it are a progress readout plus
 * prev/next buttons. Callers pass the responsive layout classes:
 * flex row under `md`, their existing grid at `md` and up, where the
 * controls hide and the container stops scrolling.
 */

interface RailState {
  activeIndex: number;
  /** 0..1 scroll progress across the rail. */
  progress: number;
  canPrev: boolean;
  canNext: boolean;
}

function readRail(el: HTMLDivElement, count: number): RailState {
  const max = el.scrollWidth - el.clientWidth;
  const activeIndex = Math.min(
    Math.max(count - 1, 0),
    railActiveIndex(el, count),
  );
  return {
    activeIndex,
    progress:
      max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0,
    canPrev: el.scrollLeft > 4,
    canNext: el.scrollLeft < max - 4,
  };
}

/** Index of the child whose snap offset is nearest the scroll position. */
function railActiveIndex(el: HTMLDivElement, count: number): number {
  const first = el.firstElementChild as HTMLElement | null;
  if (!first || count < 2) return 0;
  const base = first.offsetLeft;
  let active = 0;
  let nearest = Infinity;
  for (let i = 0; i < el.children.length; i += 1) {
    const child = el.children[i] as HTMLElement;
    const distance = Math.abs(child.offsetLeft - base - el.scrollLeft);
    if (distance < nearest) {
      nearest = distance;
      active = i;
    }
  }
  return active;
}

export function useScrollRail(
  ref: RefObject<HTMLDivElement | null>,
  count: number,
) {
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState<RailState>({
    activeIndex: 0,
    progress: 0,
    canPrev: false,
    canNext: count > 1,
  });

  const sync = useCallback(() => {
    const el = ref.current;
    if (el) setState(readRail(el, count));
  }, [ref, count]);

  useEffect(() => {
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);

  const goTo = useCallback(
    (index: number) => {
      const el = ref.current;
      if (!el) return;
      const target = Math.min(Math.max(index, 0), count - 1);
      const child = el.children[target] as HTMLElement | undefined;
      const first = el.firstElementChild as HTMLElement | null;
      if (!child || !first) return;
      el.scrollTo({
        left: child.offsetLeft - first.offsetLeft,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [ref, count, reducedMotion],
  );

  return {
    ...state,
    onScroll: sync,
    goTo,
    prev: () => goTo(state.activeIndex - 1),
    next: () => goTo(state.activeIndex + 1),
  };
}

export function RailControls({
  label,
  count,
  activeIndex,
  progress,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: {
  label: string;
  count: number;
  activeIndex: number;
  progress: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  if (count < 2) return null;

  const buttonClass =
    "flex size-10 items-center justify-center rounded-full border border-ink/20 bg-paper text-ink transition hover:border-terracotta hover:text-terracotta disabled:pointer-events-none disabled:opacity-40";

  return (
    <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs tabular-nums text-muted-foreground">
          {activeIndex + 1} / {count}
        </span>
        <span
          aria-hidden="true"
          className="block h-1 w-24 overflow-hidden rounded-full bg-ink/10"
        >
          <span
            className="block h-full rounded-full bg-terracotta transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </span>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={!canPrev}
          aria-label={`Previous ${label}`}
          className={buttonClass}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          aria-label={`Next ${label}`}
          className={buttonClass}
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

const RAIL_BASE =
  "scroll-rail relative flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-1 -mx-6 px-6 scroll-pl-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ScrollRail({
  label,
  className,
  children,
}: {
  /** Accessible name for the scroll region and prev/next buttons. */
  label: string;
  /** Responsive container layout (grid at `md` and up). */
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const rail = useScrollRail(ref, count);

  return (
    <div>
      <div
        ref={ref}
        onScroll={rail.onScroll}
        tabIndex={0}
        role="region"
        aria-label={label}
        className={cn(RAIL_BASE, className)}
      >
        {children}
      </div>
      <RailControls
        label={label}
        count={count}
        activeIndex={rail.activeIndex}
        progress={rail.progress}
        canPrev={rail.canPrev}
        canNext={rail.canNext}
        onPrev={rail.prev}
        onNext={rail.next}
      />
    </div>
  );
}
