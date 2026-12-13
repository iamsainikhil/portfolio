"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, Rss } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

// One footer for all routes (cream ground + ink hairline, like the
// header); only the script watermark word varies per page.
const FOOTER_THEME = {
  /** Animated background gradient lives in globals.css (.site-footer),
      token-driven per colour mode; only the glow colour is inline. */
  /** Pointer-glow and orb colour (mid-tone, visible on cream). */
  glow: "#8a6d2f",
  /** Custom-cursor pill colour on footer links. */
  accent: "#91a889",
};

function wordForPath(pathname: string | null): string {
  if (!pathname || pathname === "/") return "hello";
  if (pathname.startsWith("/about")) return "craft";
  if (pathname.startsWith("/projects/")) return "story";
  if (pathname.startsWith("/projects")) return "build";
  if (pathname.startsWith("/blog/category/")) return "filed";
  if (pathname.startsWith("/blog/tag/")) return "tagged";
  if (pathname.startsWith("/blog/")) return "read";
  if (pathname.startsWith("/blog")) return "notes";
  if (pathname.startsWith("/resume")) return "journey";
  return "hello";
}

const SOCIAL_LINK_CLASS =
  "flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-paper/70 backdrop-blur-sm transition duration-300 hover:scale-110 hover:rotate-6 hover:border-terracotta hover:bg-terracotta";
// No letter-spacing hover (it shifted neighbours); colour/lift/sweep only.
const TEXT_LINK_CLASS =
  "relative inline-block whitespace-nowrap pb-1 transition duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-terracotta after:transition-transform after:duration-300 hover:-translate-y-0.5 hover:text-terracotta hover:after:scale-x-100";

export function SiteFooter() {
  const pathname = usePathname();
  const theme = { ...FOOTER_THEME, word: wordForPath(pathname) };

  // True back-to-top (smooth; instant under reduced motion).
  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }

  // Pointer glow follows the mouse inside the footer via CSS vars.
  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--fx",
      `${event.clientX - rect.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--fy",
      `${event.clientY - rect.top}px`,
    );
  }

  return (
    <footer
      onPointerMove={handlePointerMove}
      className="site-footer footer-gradient relative overflow-hidden border-t border-ink/10 text-ink"
    >
      <div
        aria-hidden="true"
        className="float absolute -left-16 -top-20 h-44 w-44 rounded-full opacity-25 blur-3xl"
        style={{ backgroundColor: theme.glow }}
      />
      <div
        aria-hidden="true"
        className="float-delay absolute inset-0 m-auto h-48 w-48 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: theme.glow }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(440px circle at var(--fx, 50%) var(--fy, 50%), ${theme.glow}2e, transparent 65%)`,
        }}
      />

      {/* xl+ only: below that the centred word would overlap the
          footer links on either side (measured: still ~95px into
          the right cluster at lg for the longest word, "journey"). */}
      <span
        key={theme.word}
        aria-hidden="true"
        className="grow pointer-events-none absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 select-none font-display text-[6.5rem] font-bold whitespace-nowrap leading-none text-ink/[0.05] rotate-[-4deg] xl:block"
      >
        {theme.word}
      </span>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-8 text-sm sm:flex-row sm:items-center lg:px-10">
        <Link
          href="/"
          data-cursor="Hello"
          data-cursor-accent={theme.accent}
          className="group flex items-center gap-3"
        >
          <span className="inline-flex transition duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <LogoMark className="h-8 w-8" />
          </span>
          <span className="text-ink/70">
            © {new Date().getFullYear()}{" "}
            <span className="footer-gradient-text bg-gradient-to-r from-moss via-clay to-terracotta bg-clip-text font-semibold text-transparent">
              Sai Nikhil
            </span>
          </span>
        </Link>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-ink/70">
          {SITE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              data-cursor={social.label}
              data-cursor-accent={theme.accent}
              className={cn("group", SOCIAL_LINK_CLASS)}
            >
              {/* Simple Icons glyphs: ink silhouettes, inverting on hover/dark. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${social.slug}.svg`}
                alt=""
                width={16}
                height={16}
                loading="lazy"
                className="h-4 w-4 brightness-0 opacity-80 transition duration-300 group-hover:scale-110 group-hover:invert dark:invert dark:group-hover:invert-0"
              />
            </a>
          ))}
          <a
            href="/feed.xml"
            aria-label="RSS feed"
            title="RSS feed"
            data-cursor="Feed"
            data-cursor-accent={theme.accent}
            className={cn("group", SOCIAL_LINK_CLASS)}
          >
            <Rss
              className="size-4 transition duration-300 group-hover:scale-110 group-hover:text-bone dark:group-hover:text-[#140c0a]"
              aria-hidden="true"
            />
          </a>
          <span className="mx-1 hidden h-5 w-px bg-ink/15 sm:block" aria-hidden="true" />
          <Link
            href="/"
            data-cursor="Home"
            data-cursor-accent={theme.accent}
            className={TEXT_LINK_CLASS}
          >
            Home
          </Link>
          <a
            href={SITE.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="Old site"
            data-cursor-accent={theme.accent}
            className={TEXT_LINK_CLASS}
          >
            Archive
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            data-cursor="Top"
            data-cursor-accent={theme.accent}
            className={cn(SOCIAL_LINK_CLASS, "hover:text-bone dark:hover:text-[#140c0a]")}
          >
            <ArrowUp className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
