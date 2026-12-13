"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";

// Header theme toggle (springy Sun/Moon morph). Syncs with the
// layout pre-paint script; follows the OS scheme until a manual
// choice is stored, then persists to localStorage.
export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const syncFromClass = () =>
      setTheme(
        document.documentElement.classList.contains("dark")
          ? "dark"
          : "light",
      );
    syncFromClass();

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem("theme")) return;
      } catch {
        return;
      }
      document.documentElement.classList.toggle("dark", event.matches);
      syncFromClass();
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable: the class toggle still applies this session.
    }
  }

  const nextLabel = theme === "light" ? "Dark" : "Light";

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.88 }}
      aria-pressed={theme === "dark"}
      aria-label={`Switch to ${nextLabel.toLowerCase()} mode`}
      title={`Switch to ${nextLabel.toLowerCase()} mode`}
      data-cursor={nextLabel}
      data-cursor-accent="#C39A4A"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 transition-colors hover:border-gold"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -70, scale: 0.55, opacity: 0, filter: "blur(3px)" }}
          animate={{
            rotate: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            color: theme === "dark" ? "#E07356" : "#C39A4A",
          }}
          exit={{ rotate: 70, scale: 0.55, opacity: 0, filter: "blur(3px)" }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="flex"
        >
          {theme === "light" ? (
            <Sun className="size-5" aria-hidden="true" />
          ) : (
            <Moon className="size-5" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
