"use client";

import { useState } from "react";
import { Check, Copy, Rss } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// RSS bar: subscribe button (/feed.xml) + copyable feed URL.
export function RssSubscribe({ feedUrl }: { feedUrl: string }) {
  const [copied, setCopied] = useState(false);

  async function copyFeedUrl() {
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable (permissions/insecure context), the URL
      // is visible in the bar for manual copying.
      setCopied(false);
    }
  }

  return (
    <div className="relative w-full max-w-md">
      <div className="flex items-center gap-2 rounded-full border border-ink/15 bg-cream p-1.5 dark:bg-elevated">
        <a
          href={feedUrl}
          className={buttonVariants({
            className:
              "min-h-11 shrink-0 gap-2 rounded-full bg-terracotta px-5 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
          })}
        >
          <Rss className="size-4" aria-hidden="true" />
          Subscribe via RSS
        </a>
        <span
          className="min-w-0 flex-1 truncate px-2 font-mono text-xs text-muted-foreground"
          title={feedUrl}
        >
          {feedUrl.replace(/^https?:\/\//, "")}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={copyFeedUrl}
          aria-label={copied ? "Feed URL copied" : "Copy RSS feed URL"}
          title={copied ? "Copied" : "Copy RSS feed URL"}
          className="size-9 shrink-0 rounded-full text-moss hover:bg-terracotta/10 hover:text-terracotta"
        >
          {copied ? (
            <Check className="size-4 text-moss" aria-hidden="true" />
          ) : (
            <Copy className="size-4" aria-hidden="true" />
          )}
        </Button>
      </div>
      <span aria-live="polite" className="sr-only">
        {copied ? "Feed URL copied to clipboard" : ""}
      </span>
      {/* Absolutely positioned so the confirmation line never adds
          height to the bar (which threw off row alignment). */}
      <p className={cn("absolute inset-x-0 top-full mt-2 text-xs text-muted-foreground transition-opacity", copied ? "opacity-100" : "opacity-0")}>
        Feed URL copied, paste it into your reader.
      </p>
    </div>
  );
}
