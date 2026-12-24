"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, SmilePlus } from "lucide-react";
import { CommentSection } from "@/components/comment-section";
import { ReactionBar } from "@/components/reaction-bar";
import { buttonVariants } from "@/components/ui/button";
import type { Comment } from "@/lib/firebase/types";
import { cn } from "@/lib/utils";

type Panel = "reactions" | "comments";

/** Prompt shown after the main content. Clicking either nudge button
 * opens both reactions and comments, scrolls them into view, and moves
 * keyboard focus to the section that matches the activated button. */
export function EngagementSection({
  kind,
  pageKey,
  initialCounts,
  path,
  comments,
}: {
  kind: "note" | "project";
  pageKey: string;
  initialCounts: Record<string, number>;
  path: string;
  comments: Comment[];
}) {
  const [open, setOpen] = useState(false);
  const pendingFocus = useRef<Panel | null>(null);
  const engagementRef = useRef<HTMLDivElement>(null);

  function focusPanel(panel: Panel) {
    const root = engagementRef.current;
    if (!root) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    root.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
    const target =
      panel === "reactions"
        ? root.querySelector<HTMLElement>(
            "#reactions button:not(:disabled)",
          ) ?? root.querySelector<HTMLElement>("#reactions-heading")
        : root.querySelector<HTMLTextAreaElement>("#comment-message") ??
          root.querySelector<HTMLElement>("#comments-heading");
    target?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!open) return;
    const panel = pendingFocus.current;
    if (!panel) return;
    const frame = window.requestAnimationFrame(() => {
      pendingFocus.current = null;
      focusPanel(panel);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  function openEngagement(panel: Panel) {
    if (open) {
      focusPanel(panel);
      return;
    }
    pendingFocus.current = panel;
    setOpen(true);
  }

  const isNote = kind === "note";

  return (
    <>
      <aside
        aria-label="React or comment"
        className="relative overflow-hidden rounded-[2rem] border border-terracotta/25 bg-gradient-to-br from-terracotta/[0.08] via-paper to-gold/[0.12] p-6 text-center sm:p-8"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-12 size-32 rounded-full bg-terracotta/10 blur-2xl"
        />
        <p className="relative font-mono text-[10px] uppercase tracking-[.22em] text-terracotta">
          Before you go
        </p>
        <h2 className="relative mt-3 font-display text-2xl font-bold tracking-[-.03em] text-ink sm:text-3xl">
          {isNote
            ? "Did this note help?"
            : "Did this project spark something?"}
        </h2>
        <p className="relative mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
          {isNote
            ? "Drop a reaction or leave a comment. It tells me what to write next."
            : "Drop a reaction or leave a comment. It tells me what to build next."}
        </p>
        <div className="relative mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openEngagement("reactions")}
            aria-expanded={open}
            aria-controls="reactions comments"
            className={cn(
              buttonVariants({
                className:
                  "min-h-10 gap-2 rounded-full bg-terracotta px-5 text-sm font-semibold text-bone hover:bg-clay dark:text-[#140c0a]",
              }),
              open && "ring-2 ring-terracotta/40 ring-offset-2 ring-offset-paper",
            )}
          >
            <SmilePlus className="size-4" aria-hidden="true" />
            React
          </button>
          <button
            type="button"
            onClick={() => openEngagement("comments")}
            aria-expanded={open}
            aria-controls="reactions comments"
            className={cn(
              buttonVariants({
                variant: "outline",
                className:
                  "min-h-10 gap-2 rounded-full border-ink/20 px-5 text-sm hover:border-moss hover:text-moss",
              }),
              open && "ring-2 ring-moss/30 ring-offset-2 ring-offset-paper",
            )}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Comment
          </button>
        </div>
      </aside>

      {open ? (
        <div
          ref={engagementRef}
          className="mt-14 scroll-mt-32 space-y-14"
        >
          <ReactionBar pageKey={pageKey} initialCounts={initialCounts} />
          <CommentSection path={path} comments={comments} />
        </div>
      ) : null}
    </>
  );
}
