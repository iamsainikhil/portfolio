import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** Gold hand-drawn underline used under hero accent words (from the drafts). */
export function Squiggle({
  className,
  path = "M4 14C56 4 139 4 244 11",
}: {
  className?: string;
  path?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={cn("absolute -bottom-4 left-0 h-5 w-full", className)}
      viewBox="0 0 250 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="line-draw"
        d={path}
        stroke="#C39A4A"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Small leaf sprig illustration from the draft heroes. */
function LeafSprig({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("absolute bottom-4 left-0 h-36 w-44 text-moss/50", className)}
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M8 130C30 95 34 65 24 12M25 94C53 90 66 73 76 51M25 76C3 70 0 54 2 42M25 53C43 50 51 38 55 25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M29 90C46 83 58 88 63 99C47 102 36 99 29 90ZM26 74C12 73 5 67 3 57C16 56 24 61 26 74ZM26 51C38 48 47 40 50 31C38 30 29 37 26 51Z"
        fill="currentColor"
        opacity=".45"
      />
    </svg>
  );
}

/**
 * The one hero eyebrow used above every page h1: a Lucide icon in a
 * sage circle plus a plain sentence-case label (no numbers, no mono).
 * Home/About/Blog/Resume/Projects/category/tag all use this so the
 * page headers read as one system. Section eyebrows below the hero
 * keep the separate mono style.
 */
export function HeroEyebrow({
  icon: Icon,
  children,
}: {
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex items-center gap-3 text-sm text-moss">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage/20">
        <Icon className="size-3.5" aria-hidden="true" />
      </span>
      {children}
    </div>
  );
}

interface HeroVisualProps {
  centerTop: string;
  centerScript: string;
  badgeText: React.ReactNode;
  noteScript: string;
  noteText: string;
  size?: "home" | "about";
  /** Overlay rendered between the blob and the centre circle (WebGL canvas). */
  children?: React.ReactNode;
}

/**
 * The organic blob hero visual shared by the home and about drafts:
 * morphing sage blob, breathing terracotta centre circle, floating
 * gold badge + paper note, leaf sprig, soft colour blurs.
 */
export function HeroVisual({
  centerTop,
  centerScript,
  badgeText,
  noteScript,
  noteText,
  size = "home",
  children,
}: HeroVisualProps) {
  const isHome = size === "home";
  return (
    <div
      className={cn(
        "relative flex items-center justify-center",
        isHome ? "min-h-[500px]" : "min-h-[450px]",
      )}
      aria-hidden="true"
    >
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute bottom-4 left-8 h-72 w-72 rounded-full bg-sage/25 blur-3xl" />

      {/* Blob wrapper sized to the blob itself, so the gold badge and
          paper note anchor onto the blob's edges (like the bottom-right
          note) instead of floating detached in the hero column. */}
      <div
        className={cn(
          "relative",
          isHome ? "h-[370px] w-[340px] sm:h-[450px] sm:w-[410px]" : "h-[350px] w-[320px] sm:h-[410px] sm:w-[380px]",
        )}
      >
        <LeafSprig className="-left-10 bottom-2 z-0 h-32 w-40" />
        <div className="organic-blob absolute inset-0 z-10 bg-sage/70 shadow-[20px_30px_0_rgba(82,107,83,.12)] dark:bg-sage/40 dark:shadow-[20px_30px_0_rgba(0,0,0,0.35)]">
          <div className="organic-blob-reverse absolute inset-8 border border-bone/60 bg-cream/10" />
        </div>

        {/* Miniature of the hero blob's resting silhouette, so the
            badge speaks the same shape language as the large blob it
            overlaps. Static (the morph animation rotates, which would
            spin the label); only the outer float bobbing remains. */}
        <div className="float absolute -left-4 top-8 z-20 h-24 w-24 sm:-left-8">
          <div
            className="flex h-full w-full items-center justify-center bg-gold px-3 text-center text-xs font-semibold leading-snug text-bone shadow-lg dark:text-[#140c0a]"
            style={{ borderRadius: "62% 38% 55% 45% / 42% 58% 42% 58%" }}
          >
            {badgeText}
          </div>
        </div>

        <div className="float-delay absolute -right-3 bottom-6 z-20 max-w-[170px] rounded-[25px_25px_25px_5px] bg-paper p-4 text-sm leading-5 text-muted-foreground shadow-xl sm:-right-6">
          <span className="font-script text-2xl text-terracotta">{noteScript}</span>
          <br />
          {noteText}
        </div>
      </div>

      {children}

      <div
        className={cn(
          "breathe inset-0 z-20 m-auto flex items-center justify-center rounded-full bg-terracotta text-bone shadow-xl dark:text-[#140c0a]",
          isHome ? "absolute h-36 w-36" : "absolute h-40 w-40 text-center",
        )}
      >
        <div className="text-center">
          <div className="font-mono text-[10px] uppercase tracking-[.25em] text-bone/70 dark:text-[#140c0a]/70">
            {centerTop}
          </div>
          <div className="mt-1 font-script text-5xl">{centerScript}</div>
        </div>
      </div>
    </div>
  );
}
