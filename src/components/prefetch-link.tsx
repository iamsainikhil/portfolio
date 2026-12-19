"use client";

import { useCallback, type ComponentProps } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

/**
 * Warm a route on hover/focus so the click feels instant.
 *
 * Production: `router.prefetch(..., { kind: "full" })` fills the client
 * cache with the complete route (on top of the automatic viewport
 * prefetch). Development disables every Next.js prefetch path
 * (viewport, hover intent, and manual `router.prefetch` all no-op:
 * the server would have to compile the target route), so there we
 * fetch the RSC payload directly. That compiles the route and runs
 * its data reads on the server (warming the in-process memoizer in
 * the data layers), cutting click-to-content from ~800ms to
 * roughly a tenth of that in local testing.
 */
export function useRouteWarmer() {
  const router = useRouter();
  return useCallback(
    (href: string | null | undefined) => {
      if (!href) return;
      router.prefetch(href, { kind: "full" });
      if (process.env.NODE_ENV !== "production") {
        const separator = href.includes("?") ? "&" : "?";
        void fetch(`${href}${separator}_rsc=hoverwarm`, {
          headers: { RSC: "1", "Next-Router-Prefetch": "1" },
        }).catch(() => {});
      }
    },
    [router],
  );
}

export function PrefetchLink({
  href,
  onMouseEnter,
  onFocus,
  ...props
}: ComponentProps<typeof Link>) {
  const warmRoute = useRouteWarmer();
  const warm = () => warmRoute(typeof href === "string" ? href : null);

  return (
    <Link
      href={href}
      onMouseEnter={(event) => {
        warm();
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        warm();
        onFocus?.(event);
      }}
      {...props}
    />
  );
}
