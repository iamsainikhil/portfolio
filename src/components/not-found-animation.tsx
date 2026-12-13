"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

// lottie-web touches window, so it only ever loads on the client, in
// its own async chunk. `ssr: false` is valid here because this wrapper
// is a Client Component (same pattern as hero-webgl.tsx). The lazy
// chunk also stays out of every other route: the root not-found UI is
// sent with every route, but this component only renders on a 404.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

// Decorative full-bleed 404 animation (public/404-error.json, same
// asset as short-links/qr-canvas), fetched at runtime so the 397K
// JSON never lands in a JS bundle. Renders nothing if it fails to
// load — the copy and actions in not-found.tsx still work.
export function NotFoundAnimation() {
  const [animationData, setAnimationData] = useState<object | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    fetch("/404-error.json")
      .then((r) => r.json())
      .then(setAnimationData)
      .catch(() => {
        // Animation failed to load — the page still works without it.
      });
  }, []);

  if (!animationData) return null;

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "max(100vw, 100vh)",
          height: "max(100vw, 100vh)",
        }}
      >
        <Lottie
          animationData={animationData}
          loop={!reducedMotion}
          autoplay={!reducedMotion}
          style={{ width: "100%", height: "100%" }}
        />
      </div>
    </div>
  );
}
