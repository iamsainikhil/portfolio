const COLORS = ["#C96F52", "#C39A4A", "#91A889", "#526B53", "#A84F3B"];

/**
 * One big celebratory confetti blast across the full page width,
 * used when a reader finishes a note or reaches the end of a
 * project. A single high-count burst with full spread covers the
 * whole viewport like a party popper. The library is dynamically
 * imported so it never lands in the initial bundle, and
 * reduced-motion users get no burst at all.
 */
export async function fireCelebration(
  origin: { x: number; y: number } = { x: 0.5, y: 0.6 },
) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const confetti = (await import("canvas-confetti")).default;
  void confetti({
    particleCount: 240,
    spread: 120,
    startVelocity: 45,
    scalar: 1.05,
    ticks: 260,
    decay: 0.95,
    gravity: 0.9,
    colors: COLORS,
    disableForReducedMotion: true,
    zIndex: 90,
    origin,
  });
}
