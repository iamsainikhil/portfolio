import { cn } from "@/lib/utils";

/**
 * Personal logo mark: a terminal-style `<S>` — code brackets around an
 * S drawn with circuit-node terminals, on a terracotta squircle.
 * Evolved from the old portfolio's code-window logo (window chrome +
 * `</>`), simplified into a bold glyph that stays legible from
 * favicon (16px) to header (44px) sizes.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={cn("shrink-0", className)}
      role="img"
      aria-label="Sai Nikhil logo"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#C96F52" />
      {/* Left code bracket */}
      <path
        d="M22 23 L13 32 L22 41"
        fill="none"
        stroke="#EFD9A7"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right code bracket */}
      <path
        d="M42 23 L51 32 L42 41"
        fill="none"
        stroke="#EFD9A7"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central S with circuit-node terminals */}
      <path
        d="M39 23.5 C35 19.5 26.5 21 27.5 26.5 C28.3 30.8 36.2 30.8 37.2 35 C38.2 39.5 29.5 42 25.5 38"
        fill="none"
        stroke="#FBF8F1"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <circle cx="39" cy="23.5" r="2.4" fill="#EFD9A7" />
      <circle cx="25.5" cy="38" r="2.4" fill="#EFD9A7" />
    </svg>
  );
}
