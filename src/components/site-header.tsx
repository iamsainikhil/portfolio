"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LogoMark } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { CONTACT_HREF, NAV_ITEMS } from "@/lib/site";
import { cn } from "@/lib/utils";

function isActive(pathname: string, prefixes: string[]) {
  return prefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Same-page header clicks (e.g. the logo while already home, scrolled
  // down) do not trigger Next's scroll-to-top, which would leave the
  // visitor below the hero. Scroll to the top explicitly in that case.
  // Any hash left by an earlier anchor click (e.g. #contact) is dropped
  // so the URL reflects the top of the page again.
  const handleTopClick = (hrefPath: string) =>
    (event: React.MouseEvent) => {
      if (pathname === hrefPath) {
        event.preventDefault();
        setOpen(false);
        if (window.location.hash) {
          window.history.replaceState(null, "", hrefPath);
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-cream/95 backdrop-blur transition-shadow",
        scrolled && "shadow-[0_8px_30px_var(--shadow-header)]",
      )}
      style={{ viewTransitionName: "main-nav" }}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          onClick={handleTopClick("/")}
          className="flex items-center gap-3"
          style={{ viewTransitionName: "brand" }}
          aria-label="Sai Nikhil home"
        >
          <LogoMark className="h-11 w-11" />
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Sai Nikhil
          </span>
        </Link>

        <nav
          className="hidden items-center gap-9 text-sm text-muted-foreground md:flex"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.activePrefixes);
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={handleTopClick(item.href)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative transition hover:text-terracotta",
                  active && "font-semibold text-terracotta",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-0.5 w-full origin-left rounded-full bg-terracotta transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href={CONTACT_HREF}
            className={buttonVariants({
              variant: "outline",
              className:
                "hidden min-h-11 rounded-full border-ink/20 px-5 text-sm hover:border-terracotta hover:bg-terracotta hover:text-bone dark:hover:border-terracotta dark:hover:bg-terracotta dark:hover:text-[#140c0a] sm:inline-flex",
            })}
          >
            Contact
          </Link>

          <button
            type="button"
            ref={menuButtonRef}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-terracotta hover:text-terracotta md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-ink/10 md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={handleTopClick(item.href)}
                  aria-current={
                    isActive(pathname, item.activePrefixes) ? "page" : undefined
                  }
                  className={cn(
                    "rounded-full px-4 py-3 font-display text-lg font-semibold text-ink transition hover:bg-terracotta/10 hover:text-terracotta",
                    isActive(pathname, item.activePrefixes) &&
                      "bg-terracotta/10 text-terracotta",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={CONTACT_HREF}
                className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-terracotta px-5 text-sm font-semibold text-bone transition dark:text-[#140c0a] hover:bg-clay"
              >
                Contact
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
