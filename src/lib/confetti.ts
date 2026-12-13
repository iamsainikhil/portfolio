const COLORS = ["#C96F52", "#C39A4A", "#91A889", "#526B53", "#A84F3B"];

// Full-width celebration burst (note/project completion). Library is
// dynamically imported; reduced-motion users get no burst.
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
