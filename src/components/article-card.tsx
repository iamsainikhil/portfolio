import * as prismic from "@prismicio/client";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { ArrowUpRight } from "lucide-react";
import { linkResolver } from "@/lib/prismic/client";
import type { ArticleDocument } from "@/lib/prismic/types";
import { cn } from "@/lib/utils";

const ACCENTS = [
  { border: "border-terracotta", hoverTitle: "group-hover:text-terracotta" },
  { border: "border-gold", hoverTitle: "group-hover:text-clay" },
  { border: "border-sage", hoverTitle: "group-hover:text-moss" },
] as const;

function articleMeta(article: ArticleDocument): string {
  const label = article.tags?.[0] ?? "Note";
  const readTime = article.data.read_time ? ` · ${article.data.read_time} min read` : "";
  return `${label}${readTime}`;
}

/**
 * “Notes” card in the draft style: coloured top rule, mono meta,
 * display title, excerpt, “Read note”. The featured variant is a
 * large split card with the article image (used on /blog).
 */
export function ArticleCard({
  article,
  index = 0,
  variant = "note",
}: {
  article: ArticleDocument;
  index?: number;
  variant?: "note" | "featured";
}) {
  const accent = ACCENTS[index % ACCENTS.length];
  const title = prismic.asText(article.data.title);
  const excerpt = prismic.asText(article.data.excerpt);
  const image = article.data.article_image;
  const dateLabel = article.data.created
    ? new Date(article.data.created).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  if (variant === "featured") {
    return (
      <PrismicNextLink
        document={article}
        linkResolver={linkResolver}
        data-cursor="Read"
        className="group grid overflow-hidden rounded-[2rem] border border-ink/10 bg-paper shadow-sm transition-shadow hover:shadow-md md:grid-cols-2"
      >
        {prismic.isFilled.image(image) && image.url ? (
          <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto md:min-h-[340px]">
            <PrismicNextImage
              field={image}
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          </div>
        ) : null}
        <div className="flex flex-col justify-center p-8 lg:p-12">
          <div className="font-mono text-xs uppercase tracking-[.18em] text-terracotta">
            Start here
          </div>
          <div className="mt-4 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
            {articleMeta(article)}
            {dateLabel ? ` · ${dateLabel}` : ""}
          </div>
          <h3
            className={cn(
              "mt-6 font-display text-4xl font-bold leading-tight tracking-tight transition group-hover:text-terracotta lg:text-5xl",
            )}
          >
            {title || article.uid}
          </h3>
          {excerpt ? (
            <p className="mt-5 text-base leading-7 text-muted-foreground">{excerpt}</p>
          ) : null}
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-moss">
            Read note
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </PrismicNextLink>
    );
  }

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
        <p className="mt-5 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-muted-foreground">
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
        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
      </PrismicNextLink>
    </article>
  );
}
