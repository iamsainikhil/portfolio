import type { Metadata } from "next";
import * as prismic from "@prismicio/client";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import { notFound } from "next/navigation";
import {
  getArticle,
  getArticleAuthor,
  getArticleCategories,
  getArticleUIDs,
} from "@/lib/prismic/queries";
import { ArticleBody } from "@/components/article-body";
import { linkResolver } from "@/lib/prismic/client";
import type { ArticleSlice } from "@/lib/prismic/types";

export const revalidate = 60;

export async function generateStaticParams() {
  return getArticleUIDs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ uid: string }>;
}): Promise<Metadata> {
  const { uid } = await params;
  const article = await getArticle(uid);
  if (!article) return { title: "Article — Sai Nikhil" };

  const title = prismic.asText(article.data.title);
  const description = prismic.asText(article.data.excerpt);
  const image = prismic.isFilled.image(article.data.article_image)
    ? article.data.article_image.url
    : undefined;

  return {
    title: `${title} — Sai Nikhil`,
    description,
    openGraph: { title, description, images: image ? [image] : undefined },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const article = await getArticle(uid);
  if (!article) notFound();

  const [author, categories] = await Promise.all([
    getArticleAuthor(article),
    getArticleCategories(article),
  ]);

  const title = prismic.asText(article.data.title);
  const image = article.data.article_image;

  return (
    <article className="py-12">
      <h1 className="text-center text-4xl font-bold tracking-tight">{title}</h1>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-neutral-500">
        {article.data.created ? (
          <span>
            {new Date(article.data.created).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        ) : null}
        {article.data.read_time ? (
          <span>· {article.data.read_time} min read</span>
        ) : null}
        {author ? <span>· {author.data.name}</span> : null}
      </div>

      {categories.length ? (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <PrismicNextLink
              key={category.id}
              document={category}
              linkResolver={linkResolver}
              className="rounded-full border border-neutral-800 px-3 py-1 text-xs text-neutral-400"
            >
              {category.data.name}
            </PrismicNextLink>
          ))}
        </div>
      ) : null}

      {prismic.isFilled.image(image) && image.url ? (
        <PrismicNextImage
          field={image}
          className="mt-8 w-full rounded-2xl"
          priority
        />
      ) : null}

      <div className="mx-auto mt-8 max-w-2xl text-neutral-200">
        <ArticleBody
          slices={(article.data.body ?? []) as unknown as ArticleSlice[]}
        />
      </div>
    </article>
  );
}
