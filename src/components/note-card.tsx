"use client";

import Image from "next/image";
import { PrefetchLink } from "@/components/prefetch-link";

export interface NoteCardData {
  id: string;
  uid: string;
  title: string;
  excerpt: string;
  /** First Prismic tag (or copy override), used as the card category label. */
  categoryLabel: string;
  /** e.g. "8 min read" (empty when unknown). */
  readLabel: string;
  dateShort: string;
  imageUrl?: string;
  imageAlt?: string;
}

/** Card-based note preview shared by the blog, home, category, and tag pages. */
export function NoteCard({ item }: { item: NoteCardData }) {
  const { title, excerpt } = item;
  return (
    <article
      // Anchor target for the note page's "All notes" back link.
      id={`note-${item.uid}`}
      data-cursor="Read"
      className="article-card group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-paper p-7 text-ink shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl"
    >
      <PrefetchLink
        href={`/blog/${item.uid}`}
        prefetch={true}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0"
      />

      <PrefetchLink
        href={`/blog/${item.uid}`}
        prefetch={true}
        className="relative mb-8 block aspect-[1200/630] overflow-hidden rounded-[1.5rem] bg-cream ring-1 ring-ink/10"
        aria-label={`${title}, read note`}
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.imageAlt || title}
            fill
            sizes="(max-width: 768px) 85vw, 40vw"
            className="article-art object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <span className="article-art absolute left-1/2 top-1/2 block h-32 w-48 -translate-x-1/2 -translate-y-1/2 transition duration-700">
            <span className="absolute left-1/2 top-1/2 h-28 w-44 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-moss/60" />
            <span className="absolute left-1/2 top-1/2 h-20 w-28 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-terracotta/60" />
            <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
          </span>
        )}
      </PrefetchLink>

      <div className="pointer-events-none font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {item.readLabel || "Note"}
        {item.dateShort ? ` · ${item.dateShort}` : ""}
      </div>
      <h3 className="pointer-events-none mt-4 line-clamp-2 min-h-[4.5rem] font-display text-3xl font-bold leading-tight tracking-tight text-ink transition group-hover:text-terracotta">
        <PrefetchLink
          href={`/blog/${item.uid}`}
          prefetch={true}
          className="pointer-events-auto"
        >
          {title}
        </PrefetchLink>
      </h3>
      {excerpt ? (
        <p className="pointer-events-none mt-4 line-clamp-2 min-h-[3.25rem] text-sm leading-6 text-muted-foreground">
          <PrefetchLink
            href={`/blog/${item.uid}`}
            prefetch={true}
            className="pointer-events-auto block"
          >
            {excerpt}
          </PrefetchLink>
        </p>
      ) : null}
      <div className="pointer-events-none mt-auto flex flex-col items-start">
        {item.categoryLabel ? (
          <div className="pt-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink/70 dark:bg-elevated">
              {item.categoryLabel}
            </span>
          </div>
        ) : null}
        <PrefetchLink
          href={`/blog/${item.uid}`}
          prefetch={true}
          className="read-link pointer-events-auto relative z-10 inline-flex items-center gap-2 pt-7 text-sm font-semibold text-moss transition hover:text-terracotta"
        >
          Read note
        </PrefetchLink>
      </div>
    </article>
  );
}
