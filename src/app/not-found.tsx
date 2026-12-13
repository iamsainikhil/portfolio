import type { Metadata } from "next";
import Link from "next/link";
import { Home } from "lucide-react";
import { GoBackButton } from "@/components/go-back-button";
import { NotFoundAnimation } from "@/components/not-found-animation";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found | Sai Nikhil",
  description:
    "This page doesn't exist, or the link you used is broken or outdated.",
};

// Root 404: also catches unmatched URLs and notFound() calls from
// blog/[uid] and projects/[id]. Kept a Server Component (Next.js
// ships root not-found with every route) — only the Lottie backdrop
// and the history-back button are client islands.
export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <NotFoundAnimation />

      {/* Overlay content, mirroring the short-links/qr-canvas error
          page. The root layout already provides the header/footer,
          so the stage fills the viewport below the sticky header
          (h-24) instead of min-h-screen. */}
      <div className="relative mx-auto flex min-h-[calc(100svh-6rem)] max-w-7xl flex-col items-center justify-end gap-4 px-6 pb-16 pt-24 lg:px-10">
        <div className="w-full max-w-sm space-y-4 rounded-2xl border border-ink/10 bg-paper/80 px-8 py-6 text-center shadow-xl backdrop-blur-md dark:border-bone/10">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[.18em] text-terracotta">
              Error 404
            </p>
            <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
              Page not found
            </h1>
            <p className="text-sm text-muted-foreground">
              This page doesn’t exist, or the link you used is broken or
              outdated.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className={buttonVariants({
                className:
                  "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
              })}
            >
              <Home className="size-4" aria-hidden="true" />
              Go home
            </Link>
            <GoBackButton />
          </div>
        </div>
      </div>
    </section>
  );
}
