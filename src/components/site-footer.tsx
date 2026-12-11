import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-6 py-8 text-sm sm:flex-row sm:items-center lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta font-script text-lg text-paper">
            s
          </span>
          <span className="text-paper/60">
            © {new Date().getFullYear()} Sai Nikhil
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-paper/60">
          <a
            href={`mailto:${SITE.email}`}
            className="transition hover:text-gold"
          >
            {SITE.email}
          </a>
          {SITE.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-gold"
            >
              {social.label}
            </a>
          ))}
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
