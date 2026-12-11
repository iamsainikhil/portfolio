"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

type CursorVariant = "default" | "interactive" | "label" | "pressed";
/** "brand" = terracotta dot for light surfaces; "paper" = paper dot for dark/saturated ones. */
type CursorTheme = "brand" | "paper";

const TERRA_RGB: [number, number, number] = [201, 111, 82];
const PAPER_RGB: [number, number, number] = [251, 248, 241];
const CREAM_RGB: [number, number, number] = [245, 239, 229];

function parseColor(color: string): [number, number, number, number] | null {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return null;
  const parts = match[1].split(",").map((part) => Number.parseFloat(part));
  if (parts.length < 3 || parts.some(Number.isNaN)) return null;
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const linear = (channel: number) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function contrastRatio(l1: number, l2: number): number {
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const TERRA_LUM = relativeLuminance(TERRA_RGB);
const PAPER_LUM = relativeLuminance(PAPER_RGB);

/** Luminance of a #RRGGBB accent (for label text colour choice). */
function hexLuminance(hex: string): number | null {
  const match = hex.match(/^#([0-9a-f]{6})$/i);
  if (!match) return null;
  const int = Number.parseInt(match[1], 16);
  return relativeLuminance([(int >> 16) & 255, (int >> 8) & 255, int & 255]);
}

/**
 * Effective background colour under an element: composites translucent
 * ancestor backgrounds over the cream page base, then picks whichever
 * cursor colour (terracotta or paper) contrasts more against it.
 * This keeps the cursor visible on cream, paper, terracotta, moss,
 * gold, sage, ink, and dark card surfaces alike.
 */
function themeForElement(element: Element): CursorTheme {
  const layers: Array<[number, number, number, number]> = [];
  let node: Element | null = element;
  while (node) {
    const bg = parseColor(getComputedStyle(node).backgroundColor);
    if (bg && bg[3] > 0) {
      layers.push(bg);
      if (bg[3] >= 1) break;
    }
    node = node.parentElement;
  }

  let [r, g, b] = CREAM_RGB;
  for (const [lr, lg, lb, alpha] of [...layers].reverse()) {
    r = lr * alpha + r * (1 - alpha);
    g = lg * alpha + g * (1 - alpha);
    b = lb * alpha + b * (1 - alpha);
  }

  const bgLum = relativeLuminance([r, g, b]);
  return contrastRatio(PAPER_LUM, bgLum) >= contrastRatio(TERRA_LUM, bgLum)
    ? "paper"
    : "brand";
}

/**
 * Custom dynamic pointer cursor:
 * - a dot that tracks the pointer instantly,
 * - a ring that trails it on a spring,
 * - the ring expands (interactive), shows a label pill on elements
 *   with `data-cursor="View"`/`"Read"` etc., and compresses on press.
 * - colours adapt to the surface under the pointer (see themeForElement).
 *
 * Active only on fine-pointer devices without reduced-motion;
 * everywhere else (touch, reduced motion) it renders nothing and the
 * native cursor is untouched. While active, the native cursor is
 * hidden via the `custom-cursor-active` class in globals.css, except
 * over form fields, where CSS restores it for text editing.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [label, setLabel] = useState("");
  const [theme, setTheme] = useState<CursorTheme>("brand");
  // Per-element accent from `data-cursor-accent` (e.g. project cards):
  // recolours the label pill as the pointer crosses cards.
  const [accent, setAccent] = useState<{ hex: string; darkText: boolean } | null>(
    null,
  );
  const lastThemeElementRef = useRef<Element | null>(null);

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

      const target = event.target as Element | null;
      if (target && target !== lastThemeElementRef.current) {
        lastThemeElementRef.current = target;
        setTheme(themeForElement(target));
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target || typeof target.closest !== "function") return;

      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const labelText = labelled?.dataset.cursor?.trim();
      // Accent may live on an ancestor card (e.g. the MacBook screen
      // inside a project card carries data-cursor="Scroll" itself).
      const accentHex =
        target.closest<HTMLElement>("[data-cursor-accent]")?.dataset
          .cursorAccent?.trim() || labelled?.dataset.cursorAccent?.trim();
      const accentLum = accentHex ? hexLuminance(accentHex) : null;
      setAccent(
        accentHex && accentLum !== null
          ? { hex: accentHex, darkText: accentLum > 0.35 }
          : null,
      );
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

  const onDark = theme === "paper";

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
                ? (accent?.hex ??
                  (onDark
                    ? "rgba(251, 248, 241, 0.96)"
                    : "rgba(168, 75, 59, 0.95)"))
                : variant === "interactive"
                  ? onDark
                    ? "rgba(239, 217, 167, 0.18)"
                    : "rgba(201, 111, 82, 0.14)"
                  : "rgba(0, 0, 0, 0)",
            borderColor:
              variant === "label"
                ? "rgba(0, 0, 0, 0)"
                : variant === "interactive"
                  ? onDark
                    ? "rgba(239, 217, 167, 0.9)"
                    : "rgba(201, 111, 82, 0.55)"
                  : onDark
                    ? "rgba(239, 217, 167, 0.75)"
                    : "rgba(82, 107, 83, 0.45)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          style={{ borderWidth: 1.5, borderStyle: "solid" }}
        >
          <span
            className={cn(
              "whitespace-nowrap px-3 font-mono text-[10px] font-medium uppercase tracking-[.2em] transition-opacity duration-150",
              accent ? (accent.darkText ? "text-ink" : "text-paper") : onDark ? "text-ink" : "text-paper",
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
          className="-translate-x-1/2 -translate-y-1/2 rounded-full"
          animate={{
            width: variant === "label" ? 0 : 12,
            height: variant === "label" ? 0 : 12,
            opacity: visible ? 1 : 0,
            backgroundColor: accent?.hex ?? (onDark ? "#FBF8F1" : "#C96F52"),
          }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </>
  );
}
