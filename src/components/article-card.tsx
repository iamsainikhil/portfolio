"use client";

import { PrismicNextLink } from "@prismicio/next";
import { useRouteWarmer } from "@/components/prefetch-link";
import { linkResolver } from "@/lib/prismic/client";
import {
  articleCategory,
  articleExcerpt,
  articleTitle,
} from "@/lib/prismic/display";
import type { ArticleDocument } from "@/lib/prismic/types";
import { cn } from "@/lib/utils";

const ACCENTS = [
  { border: "border-terracotta", hoverTitle: "group-hover:text-terracotta" },
  { border: "border-gold", hoverTitle: "group-hover:text-clay" },
  { border: "border-sage", hoverTitle: "group-hover:text-moss" },
] as const;

function articleMeta(article: ArticleDocument): string {
  const label = articleCategory(article);
  const readTime = article.data.read_time ? ` · ${article.data.read_time} min read` : "";
  return `${label}${readTime}`;
}

/** Notes card: coloured top rule, mono meta, title, excerpt. */
export function ArticleCard({
  article,
  index = 0,
}: {
  article: ArticleDocument;
  index?: number;
}) {
  const accent = ACCENTS[index % ACCENTS.length];
  const warmRoute = useRouteWarmer();
  const warm = () =>
    warmRoute(article.uid ? `/blog/${article.uid}` : null);
  const title = articleTitle(article);
  const excerpt = articleExcerpt(article);


  return (
    <article
      // Anchor target for the note page's "All notes" back link
      // (`/blog#note-<uid>`), so returning lands on this card.
      id={article.uid ? `note-${article.uid}` : undefined}
      data-cursor="Read"
      className={cn(
        "group relative flex h-full scroll-mt-28 flex-col border-t-2 pt-6",
        accent.border,
      )}
    >
      <PrismicNextLink
        document={article}
        linkResolver={linkResolver}
        onMouseEnter={warm}
        onFocus={warm}
        prefetch={true}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0"
      />
      <div className="pointer-events-none font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {articleMeta(article)}
      </div>
      <h3
        className={cn(
          "pointer-events-none mt-6 line-clamp-2 min-h-[4.5rem] font-display text-3xl font-bold leading-tight tracking-tight transition",
          accent.hoverTitle,
        )}
      >
        <PrismicNextLink
          document={article}
          linkResolver={linkResolver}
        onMouseEnter={warm}
        onFocus={warm}
          prefetch={true}
          className="pointer-events-auto"
        >
          {title || article.uid}
        </PrismicNextLink>
      </h3>
      {excerpt ? (
        <p className="pointer-events-none mt-5 line-clamp-2 min-h-[3.25rem] text-sm leading-6 text-muted-foreground">
          <PrismicNextLink
            document={article}
            linkResolver={linkResolver}
        onMouseEnter={warm}
        onFocus={warm}
            prefetch={true}
            className="pointer-events-auto block"
          >
            {excerpt}
          </PrismicNextLink>
        </p>
      ) : null}
      <PrismicNextLink
        document={article}
        linkResolver={linkResolver}
        onMouseEnter={warm}
        onFocus={warm}
        prefetch={true}
        className="pointer-events-auto relative z-10 mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-moss transition hover:text-terracotta"
      >
        Read note
      </PrismicNextLink>
    </article>
  );
}
