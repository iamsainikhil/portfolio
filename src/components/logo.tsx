import { cn } from "@/lib/utils";

/**
 * Personal logo mark: the hero blob becomes the brand. A sage organic
 * blob (the same shape family as the hero visuals) carries the
 * terracotta centre circle with cream code brackets in negative
 * space, a gold circuit node at the top right, and the hero's inner
 * reverse ring as a faint inset echo. Bare mark, no housing tile, so
 * it stays soft and crafted from favicon (16px) to header (44px).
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
      {/* Sage blob (token-driven so it retunes brighter in dark mode) */}
      <path
        d="M32 5 C47 3 59 16 58 31 C57 47 46 59 31 58 C16 57 6 47 7 32 C8 17 17 7 32 5 Z"
        style={{ fill: "var(--color-sage)" }}
      />
      {/* Inner reverse ring, echoing the hero blob's inset outline */}
      <path
        d="M32 5 C47 3 59 16 58 31 C57 47 46 59 31 58 C16 57 6 47 7 32 C8 17 17 7 32 5 Z"
        fill="none"
        stroke="#FBF8F1"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        transform="translate(32 32) scale(0.82) translate(-32 -32)"
      />
      {/* Terracotta centre circle */}
      <circle cx="32" cy="31.5" r="13.5" style={{ fill: "var(--color-terracotta)" }} />
      {/* Code brackets in negative space */}
      <path
        d="M28.5 25.8 L23.2 31.5 L28.5 37.2"
        fill="none"
        stroke="#FBF8F1"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M35.5 25.8 L40.8 31.5 L35.5 37.2"
        fill="none"
        stroke="#FBF8F1"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Gold circuit node */}
      <circle
        cx="49.5"
        cy="14.5"
        r="3"
        stroke="#FBF8F1"
        strokeWidth="1.4"
        style={{ fill: "var(--color-gold)" }}
      />
    </svg>
  );
}
