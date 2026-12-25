import type { Metadata } from "next";
import { PrefetchLink } from "@/components/prefetch-link";
import * as prismic from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import {
  getArticle,
  getArticleAuthor,
  getArticleCategories,
  getArticleUIDs,
  getArticles,
} from "@/lib/prismic/queries";
import { SITE, SITE_URL } from "@/lib/site";
import { ArticleBody } from "@/components/article-body";
import { ZoomableImage } from "@/components/image-lightbox";
import { EngagementSection } from "@/components/engagement-section";
import { ReadingProgress } from "@/components/reading-progress";
import { getApprovedArticleComments, getReactions } from "@/lib/data/firestore";
import { reactionPageKey } from "@/lib/engagement";
import {
  articleExcerpt,
  articleTags,
  articleTitle,
} from "@/lib/prismic/display";
import type { ArticleSlice } from "@/lib/prismic/types";
import { Badge } from "@/components/ui/badge";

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
  if (!article) return { title: "Article | Sai Nikhil" };

  const title = articleTitle(article);
  const description = articleExcerpt(article);
  const image = prismic.isFilled.image(article.data.article_image)
    ? article.data.article_image.url
    : undefined;

  return {
    title: `${title} | Sai Nikhil`,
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

  const [author, categories, allArticlesRaw, comments, reactions] =
    await Promise.all([
      getArticleAuthor(article),
      getArticleCategories(article),
      getArticles(100),
      getApprovedArticleComments(uid),
      getReactions(reactionPageKey("note", uid)),
    ]);
  const allArticles = allArticlesRaw.filter((a) => a.uid);
  const currentIndex = allArticles.findIndex((a) => a.uid === uid);
  const prevArticle =
    currentIndex > 0 ? allArticles[currentIndex - 1] : undefined;
  const nextArticle =
    currentIndex >= 0 && currentIndex < allArticles.length - 1
      ? allArticles[currentIndex + 1]
      : undefined;

  const title = articleTitle(article);
  const tags = articleTags(article);
  const image = article.data.article_image;
  const dateLabel = article.data.created
    ? new Date(article.data.created).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: articleExcerpt(article),
    ...(prismic.isFilled.image(image) && image.url
      ? { image: [image.url] }
      : {}),
    author: {
      "@type": "Person",
      name: author?.data.name ?? SITE.name,
      url: SITE_URL,
    },
    ...(article.data.created
      ? { datePublished: article.data.created }
      : {}),
    ...(article.data.modified || article.data.created
      ? { dateModified: article.data.modified || article.data.created }
      : {}),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${uid}`,
    },
    publisher: { "@type": "Person", name: SITE.name, url: SITE_URL },
  };

  return (
    <article className="relative mx-auto max-w-7xl px-6 pb-28 pt-12 lg:px-10 lg:pt-20">
      <ReadingProgress>
      <PrefetchLink
        href={`/blog#note-${uid}`}
        prefetch={true}
        className="inline-flex items-center gap-2 text-sm font-medium text-moss transition hover:text-terracotta"
      >
        <ArrowLeft className="size-4" />
        All notes
      </PrefetchLink>

      <div className="mx-auto max-w-3xl text-center">
        {categories.length ? (
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((category) => {
              const categorySlug = category.uid ?? category.slugs?.[0];
              const chip = (
                <Badge
                  variant="outline"
                  className="h-auto rounded-full border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-moss transition hover:border-terracotta hover:text-terracotta"
                >
                  {category.data.name}
                </Badge>
              );
              return categorySlug ? (
                <PrefetchLink
                  key={category.id}
                  href={`/blog/category/${categorySlug}`}
                  prefetch={true}
                  data-cursor="Category"
                  className="inline-flex"
                >
                  {chip}
                </PrefetchLink>
              ) : (
                <span key={category.id} className="inline-flex">
                  {chip}
                </span>
              );
            })}
          </div>
        ) : tags.length ? (
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <PrefetchLink
                key={tag}
                href={`/blog/tag/${encodeURIComponent(tag)}`}
                prefetch={true}
                data-cursor="Tag"
                className="inline-flex"
              >
                <Badge
                  variant="outline"
                  className="h-auto rounded-full border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-moss transition hover:border-terracotta hover:text-terracotta"
                >
                  {tag}
                </Badge>
              </PrefetchLink>
            ))}
          </div>
        ) : null}

        <h1 className="mt-8 font-display text-5xl font-bold leading-[.95] tracking-[-.05em] text-ink sm:text-6xl">
          {title}
        </h1>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm text-muted-foreground">
          {author ? (
            <span className="flex items-center gap-2.5 font-medium text-ink">
              {prismic.isFilled.image(author.data.avatar) &&
              author.data.avatar.url ? (
                <PrismicNextImage
                  field={author.data.avatar}
                  className="h-9 w-9 rounded-full object-cover"
                />
              ) : null}
              {author.data.name}
            </span>
          ) : null}
          {dateLabel ? <span>{dateLabel}</span> : null}
          {article.data.read_time ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-4 text-terracotta" aria-hidden="true" />
              {article.data.read_time} min read
            </span>
          ) : null}
        </div>
      </div>

      {prismic.isFilled.image(image) && image.url ? (
        <ZoomableImage
          src={image.url}
          alt={image.alt ?? ""}
          width={image.dimensions?.width}
          height={image.dimensions?.height}
          priority
          sizes="(max-width: 1024px) 100vw, 1024px"
          className="mx-auto mt-12 max-w-5xl rounded-lg ring-1 ring-ink/10"
        />
      ) : null}

      <div className="mx-auto mt-12 max-w-2xl text-base text-ink/85">
        <ArticleBody
          slices={(article.data.body ?? []) as unknown as ArticleSlice[]}
        />
      </div>
      </ReadingProgress>

      <div className="mx-auto mt-16 max-w-2xl">
        <EngagementSection
          kind="note"
          pageKey={reactionPageKey("note", uid)}
          initialCounts={reactions}
          path={`articles/${uid}`}
          comments={comments}
        />
      </div>

      {(prevArticle || nextArticle) ? (
        <nav
          aria-label="More notes"
          className="mx-auto mt-12 grid max-w-2xl gap-4 sm:grid-cols-2"
        >
          {prevArticle ? (
            <PrefetchLink
              href={`/blog/${prevArticle.uid}`}
              prefetch={true}
              className="group rounded-lg border border-ink/10 bg-paper p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
                Previous
              </span>
              <span className="mt-3 block font-display text-xl font-bold text-ink group-hover:text-terracotta">
                {articleTitle(prevArticle) || prevArticle.uid}
              </span>
            </PrefetchLink>
          ) : (
            <span />
          )}
          {nextArticle ? (
            <PrefetchLink
              href={`/blog/${nextArticle.uid}`}
              prefetch={true}
              data-cursor="Next"
              className="group rounded-lg border border-ink/10 bg-paper p-6 text-right transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Next
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-3 block font-display text-xl font-bold text-ink group-hover:text-terracotta">
                {articleTitle(nextArticle) || nextArticle.uid}
              </span>
            </PrefetchLink>
          ) : null}
        </nav>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
    </article>
  );
}
