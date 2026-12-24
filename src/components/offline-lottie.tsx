"use client";

import Lottie, { type LottieComponentProps } from "lottie-react";

export type OfflineLottieProps = Pick<
  LottieComponentProps,
  "animationData" | "loop" | "autoplay"
>;

// Kept in its own module so offline-overlay can import it once while the
// connection is up and hold the resolved component in memory. Rendering
// it later while offline needs no further chunk request.
export default function OfflineLottie(props: OfflineLottieProps) {
  return (
    <Lottie
      {...props}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
