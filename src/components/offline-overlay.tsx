"use client";

import { useEffect, useState, type ComponentType } from "react";
import { useReducedMotion } from "motion/react";
import { WifiOff } from "lucide-react";
import offlineAnimation from "../../public/offline.json";
import type { OfflineLottieProps } from "./offline-lottie";

// Full-screen offline notice. Appears when the browser reports no
// connection (on mount after a reload, or via the offline event while
// browsing) and disappears as soon as the online event fires.
//
// The Lottie implementation is imported once after hydration and kept
// in state, instead of using next/dynamic at render time: a dynamic
// loader would request its chunk while offline and throw ChunkLoadError.
export function OfflineOverlay() {
  const [offline, setOffline] = useState(false);
  const [LottieView, setLottieView] =
    useState<ComponentType<OfflineLottieProps> | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let cancelled = false;

    const primeLottie = () => {
      import("./offline-lottie")
        .then(({ default: Component }) => {
          if (!cancelled) setLottieView(() => Component);
        })
        .catch(() => {
          // Chunk could not load (e.g. offline before priming). The
          // WifiOff icon fallback keeps the overlay usable.
        });
    };

    const handleOffline = () => {
      setOffline(true);
      primeLottie();
    };

    const handleOnline = () => {
      setOffline(false);
      primeLottie();
    };

    if (!navigator.onLine) {
      setOffline(true);
      primeLottie();
    } else {
      // Start fetching the Lottie chunk right after hydration so it is
      // already in memory if the connection drops later.
      primeLottie();
    }

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      cancelled = true;
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="offline-title"
      aria-describedby="offline-description"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 p-6 backdrop-blur-md"
    >
      <div className="w-full max-w-sm rounded-2xl border border-ink/10 bg-paper/90 px-8 py-7 text-center shadow-xl dark:border-bone/10">
        <div className="mx-auto size-40" aria-hidden="true">
          {LottieView ? (
            <LottieView
              animationData={offlineAnimation}
              loop={!reducedMotion}
              autoplay={!reducedMotion}
            />
          ) : (
            <div className="flex size-full items-center justify-center">
              <WifiOff className="size-16 text-terracotta" />
            </div>
          )}
        </div>

        <p className="mt-2 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
          No connection
        </p>
        <h2
          id="offline-title"
          className="mt-2 font-display text-2xl font-bold tracking-tight text-ink"
        >
          You’re offline
        </h2>
        <p
          id="offline-description"
          className="mt-2 text-sm text-muted-foreground"
        >
          Check your internet connection. This overlay clears automatically
          once you’re back online.
        </p>
      </div>
    </div>
  );
}
