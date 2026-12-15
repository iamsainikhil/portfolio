"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { CalendarDays, LoaderCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CALCOM_LINK, CALCOM_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

type CalApi = Awaited<
  ReturnType<(typeof import("@calcom/embed-react"))["getCalApi"]>
>;

const CAL_NAMESPACE = "book-a-call";

// The site theme is class-based (html.dark), so mirror it into Cal instead
// of relying on Cal's OS-preference "auto" theme.
function calTheme(): "dark" | "light" {
  return document.documentElement.classList.contains("dark")
    ? "dark"
    : "light";
}

function applyCalUi(cal: CalApi) {
  const theme = calTheme();
  cal("ui", {
    theme,
    layout: "month_view",
    styles: {
      branding: {
        brandColor: theme === "dark" ? "#e07356" : "#c96f52",
      },
    },
  });
}

/**
 * Icon-only "book a call" trigger that opens the Cal.com booking page as a
 * modal popup (`@calcom/embed-react`). The embed script is lazy-loaded: it
 * warms up when the button nears the viewport or is hovered/focused/touched,
 * so the modal opens instantly on click without costing the initial page
 * load. The anchor href is a real cal.com link, so no-JS visitors, modified
 * clicks (new tab), and embed failures still land on the booking page.
 */
export function BookCallButton() {
  const calPromiseRef = useRef<Promise<CalApi> | null>(null);
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const [isOpening, setIsOpening] = useState(false);

  const loadCal = useCallback(() => {
    calPromiseRef.current ??= (async () => {
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      applyCalUi(cal);
      return cal;
    })().catch((error: unknown) => {
      // Allow a later click to retry instead of caching the rejection.
      calPromiseRef.current = null;
      throw error;
    });
    return calPromiseRef.current;
  }, []);

  // The Get-in-Touch section sits at the bottom of the home page, so warm
  // the embed up shortly before the button scrolls into view.
  useEffect(() => {
    const element = anchorRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void loadCal().catch(() => {
            // Preload is best-effort; the click handler surfaces failures.
          });
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [loadCal]);

  async function handleClick(event: ReactMouseEvent<HTMLAnchorElement>) {
    // Let modified clicks (new tab/window) use the plain link.
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    setIsOpening(true);
    try {
      const cal = await loadCal();
      // Re-apply in case the site theme toggled since preload.
      applyCalUi(cal);
      cal("modal", {
        calLink: CALCOM_LINK,
        config: { layout: "month_view", theme: calTheme() },
      });
    } catch (error) {
      console.error("[cal] embed failed, opening cal.com directly:", error);
      window.open(CALCOM_URL, "_blank", "noopener,noreferrer");
    } finally {
      setIsOpening(false);
    }
  }

  const warmUp = () => {
    void loadCal().catch(() => {
      // Best-effort warm-up; the click handler surfaces failures.
    });
  };

  return (
    <a
      ref={anchorRef}
      href={CALCOM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-haspopup="dialog"
      aria-disabled={isOpening || undefined}
      aria-label="Book a 30-minute call (opens the Cal.com booking calendar)"
      title="Book a 30-min call"
      data-cursor="Book a 30-min call"
      data-cursor-accent="#C96F52"
      onClick={handleClick}
      onMouseEnter={warmUp}
      onFocus={warmUp}
      onTouchStart={warmUp}
      className={buttonVariants({
        className: cn(
          // `bone` never flips with theme, so the glyph colour must be a
          // fixed dark ink — `text-ink` turns light in dark mode and would
          // vanish against the bone background.
          "size-12 shrink-0 rounded-full bg-bone text-[#28342d] shadow-[0_18px_45px_rgba(0,0,0,0.25)] transition hover:bg-sand",
          isOpening && "pointer-events-none opacity-80",
        ),
      })}
    >
      {isOpening ? (
        <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
      ) : (
        <CalendarDays className="size-5" aria-hidden="true" />
      )}
    </a>
  );
}
