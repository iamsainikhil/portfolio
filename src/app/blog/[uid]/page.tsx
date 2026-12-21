import type { Metadata } from "next";
import { PrefetchLink } from "@/components/prefetch-link";
import * as prismic from "@prismicio/client";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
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
import { CommentSection } from "@/components/comment-section";
import { ReactionBar } from "@/components/reaction-bar";
import { ReadingProgress } from "@/components/reading-progress";
import { getApprovedArticleComments, getReactions } from "@/lib/data/firestore";
import { reactionPageKey } from "@/lib/engagement";
import { linkResolver } from "@/lib/prismic/client";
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
            {categories.map((category) => (
              <PrismicNextLink
                key={category.id}
                document={category}
                linkResolver={linkResolver}
              >
                <Badge
                  variant="outline"
                  className="h-auto rounded-full border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-moss transition hover:border-terracotta hover:text-terracotta"
                >
                  {category.data.name}
                </Badge>
              </PrismicNextLink>
            ))}
          </div>
        ) : tags.length ? (
          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="h-auto rounded-full border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-moss"
              >
                {tag}
              </Badge>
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
        <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-[2rem] ring-1 ring-ink/10">
          <PrismicNextImage field={image} className="w-full" priority />
        </div>
      ) : null}

      <div className="mx-auto mt-12 max-w-2xl text-base text-ink/85">
        <ArticleBody
          slices={(article.data.body ?? []) as unknown as ArticleSlice[]}
        />
      </div>

      {author ? (
        <div className="mx-auto mt-16 max-w-2xl rounded-[2rem] border border-ink/10 bg-paper p-8">
          <div className="font-mono text-[10px] uppercase tracking-[.22em] text-terracotta">
            Written by
          </div>
          <div className="mt-5 flex items-center gap-4">
            {prismic.isFilled.image(author.data.avatar) &&
            author.data.avatar.url ? (
              <PrismicNextImage
                field={author.data.avatar}
                className="h-14 w-14 shrink-0 rounded-full object-cover"
              />
            ) : null}
            <div>
              <div className="font-display text-xl font-bold text-ink">
                {author.data.name}
              </div>
              {author.data.social_links?.length ? (
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-moss">
                  {author.data.social_links.map((link) =>
                    link.platform_url ? (
                      <a
                        key={link.platform_name}
                        href={link.platform_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition hover:text-terracotta"
                      >
                        {link.platform_name}
                      </a>
                    ) : null,
                  )}
                </div>
              ) : null}
            </div>
          </div>
          {prismic.isFilled.richText(author.data.bio) ? (
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              {prismic.asText(author.data.bio)}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mx-auto mt-16 max-w-2xl">
        <ReactionBar
          pageKey={reactionPageKey("note", uid)}
          initialCounts={reactions}
        />
        <CommentSection path={`articles/${uid}`} comments={comments} />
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
              className="group rounded-[1.5rem] border border-ink/10 bg-paper p-6 transition hover:-translate-y-1 hover:shadow-lg"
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
              className="group rounded-[1.5rem] border border-ink/10 bg-paper p-6 text-right transition hover:-translate-y-1 hover:shadow-lg"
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
      </ReadingProgress>
    </article>
  );
}
