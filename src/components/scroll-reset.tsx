"use client";

import { useEffect } from "react";

/**
 * Reset the scroll to the top when a route's loading shell mounts.
 *
 * Next.js scrolls to the top only once the new page content
 * commits, so while a loading shell is showing, the previous
 * page's scroll position is retained (opening a card from deep in a
 * list shows the detail shell at the list's offset for a beat).
 * Mounting the shell is the moment the old page is being replaced,
 * so resetting here makes the new page start at the top.
 *
 * Skipped when the URL has a hash: that is the return-to-card
 * navigation (e.g. /projects#project-<id>), where useHashScroll
 * restores the card position instead.
 */
export function ScrollReset() {
  useEffect(() => {
    if (window.location.hash) return;
    window.scrollTo(0, 0);
  }, []);
  return null;
}
