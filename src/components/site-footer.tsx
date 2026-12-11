import Link from "next/link";
import { ArrowUp, Rss } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-8 text-sm sm:flex-row sm:items-center lg:px-10">
        <div className="flex items-center gap-3">
          <LogoMark className="h-8 w-8" />
          <span className="text-paper/60">
            © {new Date().getFullYear()} Sai Nikhil
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-paper/60">
          {SITE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="transition hover:opacity-100"
            >
              {/* Brand glyphs via Simple Icons (pinned v11 still ships
                  LinkedIn); forced cream silhouette for the ink footer. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://cdn.jsdelivr.net/npm/simple-icons@11/icons/${social.slug}.svg`}
                alt=""
                width={18}
                height={18}
                loading="lazy"
                className="h-[18px] w-[18px] brightness-0 invert opacity-70 transition hover:opacity-100"
              />
            </a>
          ))}
          <a
            href="/feed.xml"
            aria-label="RSS feed"
            title="RSS feed"
            className="text-paper/60 transition hover:text-gold"
          >
            <Rss className="size-[18px]" aria-hidden="true" />
          </a>
          <a
            href={SITE.archiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-gold"
          >
            Archive
          </a>
          <Link
            href="/"
            className="inline-flex items-center gap-1 transition hover:text-gold"
          >
            Home <ArrowUp className="size-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
