import * as prismic from "@prismicio/client";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { linkResolver } from "@/lib/prismic/client";
import type { ArticleDocument } from "@/lib/prismic/types";

export function ArticleCard({ article }: { article: ArticleDocument }) {
  const title = prismic.asText(article.data.title);
  const excerpt = prismic.asText(article.data.excerpt);
  const image = article.data.article_image;

  return (
    <PrismicNextLink
      document={article}
      linkResolver={linkResolver}
      className="group block overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 transition-colors hover:border-neutral-600"
    >
      {prismic.isFilled.image(image) && image.url ? (
        <PrismicNextImage
          field={image}
          className="aspect-[16/9] w-full object-cover"
        />
      ) : null}
      <div className="p-6">
        <h3 className="text-lg font-semibold group-hover:underline">
          {title || article.uid}
        </h3>
        {excerpt ? (
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-400">
            {excerpt}
          </p>
        ) : null}
        <p className="mt-4 text-xs text-neutral-500">
          {article.data.created
            ? new Date(article.data.created).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : ""}
          {article.data.read_time ? ` · ${article.data.read_time} min read` : ""}
        </p>
      </div>
    </PrismicNextLink>
  );
}
