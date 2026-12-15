import { PrismicNextLink } from "@prismicio/next";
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
  const title = articleTitle(article);
  const excerpt = articleExcerpt(article);


  return (
    <article
      data-cursor="Read"
      className={cn("group relative flex h-full flex-col border-t-2 pt-6", accent.border)}
    >
      <PrismicNextLink
        document={article}
        linkResolver={linkResolver}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0"
      />
      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {articleMeta(article)}
      </div>
      <h3
        className={cn(
          "mt-6 line-clamp-2 min-h-[4.5rem] font-display text-3xl font-bold leading-tight tracking-tight transition",
          accent.hoverTitle,
        )}
      >
        <PrismicNextLink document={article} linkResolver={linkResolver}>
          {title || article.uid}
        </PrismicNextLink>
      </h3>
      {excerpt ? (
        <p className="mt-5 line-clamp-2 min-h-[3.25rem] text-sm leading-6 text-muted-foreground">
          <PrismicNextLink
            document={article}
            linkResolver={linkResolver}
            className="block"
          >
            {excerpt}
          </PrismicNextLink>
        </p>
      ) : null}
      <PrismicNextLink
        document={article}
        linkResolver={linkResolver}
        className="relative z-10 mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-moss transition hover:text-terracotta"
      >
        Read note
      </PrismicNextLink>
    </article>
  );
}
