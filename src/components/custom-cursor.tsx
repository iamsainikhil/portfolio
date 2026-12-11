"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type CursorVariant = "default" | "interactive" | "label" | "pressed";

/**
 * Custom dynamic pointer cursor (see revamp plan §1.4):
 * - a terracotta dot that tracks the pointer instantly,
 * - a moss ring that trails it on a spring,
 * - the ring expands (interactive), shows a label pill on elements
 *   with `data-cursor="View"`/`"Read"` etc., and compresses on press.
 *
 * Active only on fine-pointer devices without reduced-motion;
 * everywhere else (touch, reduced motion) it renders nothing and the
 * native cursor is untouched. While active, the native cursor is
 * hidden via the `custom-cursor-active` class in globals.css — except
 * over form fields, where CSS restores it so text editing keeps its
 * I-beam.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 24, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 24, mass: 0.6 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("custom-cursor-active");

    const onPointerMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target || typeof target.closest !== "function") return;

      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const labelText = labelled?.dataset.cursor?.trim();
      if (labelText) {
        setVariant("label");
        setLabel(labelText);
        return;
      }
      setLabel("");
      const interactive = target.closest(
        'a, button, [role="button"], input, textarea, select, label, summary',
      );
      setVariant(interactive ? "interactive" : "default");
    };

    const onPointerDown = () => setVariant((v) => (v === "label" ? v : "pressed"));
    const onPointerUp = () => setVariant("default");
    const onPointerLeave = () => setVisible(false);
    const onVisibility = () => {
      if (document.hidden) setVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Trailing ring / label pill */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[70]"
        style={{ x: ringX, y: ringY }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          animate={{
            width: variant === "label" ? "auto" : variant === "interactive" ? 56 : 36,
            height: variant === "label" ? 36 : variant === "interactive" ? 56 : 36,
            scale: variant === "pressed" ? 0.85 : 1,
            backgroundColor:
              variant === "label"
                ? "rgba(168, 75, 59, 0.95)"
                : variant === "interactive"
                  ? "rgba(201, 111, 82, 0.14)"
                  : "rgba(82, 107, 83, 0)",
            borderColor:
              variant === "label"
                ? "rgba(168, 75, 59, 0)"
                : variant === "interactive"
                  ? "rgba(201, 111, 82, 0.55)"
                  : "rgba(82, 107, 83, 0.45)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          style={{ borderWidth: 1.5, borderStyle: "solid" }}
        >
          <span
            className={cn(
              "whitespace-nowrap px-3 font-mono text-[10px] font-medium uppercase tracking-[.2em] text-paper transition-opacity duration-150",
              variant === "label" ? "opacity-100" : "opacity-0",
            )}
          >
            {label}
          </span>
        </motion.div>
      </motion.div>

      {/* Instant dot (hidden while the label pill is showing) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[71]"
        style={{ x, y }}
      >
        <motion.div
          className="-translate-x-1/2 -translate-y-1/2 rounded-full bg-terracotta"
          animate={{
            width: variant === "label" ? 0 : 8,
            height: variant === "label" ? 0 : 8,
            opacity: visible ? 1 : 0,
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </>
  );
}
