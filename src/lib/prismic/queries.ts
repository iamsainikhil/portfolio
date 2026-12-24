import { cache } from "react";
import * as prismic from "@prismicio/client";
import { createPrismicClient, isPrismicConfigured } from "./client";
import { memoizeServer } from "@/lib/server-memo";
import type {
  ArticleDocument,
  AuthorDocument,
  CategoryDocument,
} from "./types";

// Prismic queries mirroring blog/pages. Helpers degrade to null/[]
// on missing config/fetch failure so builds never break on CMS outage.
//
// Every getter is wrapped twice: React `cache()` de-dupes identical
// calls within one request (e.g. `generateMetadata` + page both asking
// for the article), and `memoizeServer` reuses successful results for
// 60s across requests in this process. The second layer matters in
// `next dev`, where Next does not prefetch routes or reuse its data
// cache, so each card click re-ran every Prismic query. Empty/error
// results are never memoized (see server-memo.ts).

const articleOrderings: prismic.Ordering[] = [
  { field: "my.article.created", direction: "desc" },
];

const getArticlesImpl = cache(
  async function getArticlesImpl(pageSize = 10): Promise<ArticleDocument[]> {
    if (!isPrismicConfigured) return [];
    try {
      const client = createPrismicClient();
      return await client.getAllByType<ArticleDocument>("article", {
        orderings: articleOrderings,
        pageSize,
      });
    } catch (error) {
      console.warn("[prismic] getArticles failed:", error);
      return [];
    }
  },
);

export function getArticles(pageSize = 10): Promise<ArticleDocument[]> {
  return memoizeServer(`prismic:articles:${pageSize}`, () =>
    getArticlesImpl(pageSize),
  );
}

/** Newest `limit` articles. `getAllByType` walks every page, so a pageSize
 * cap there still returns the whole archive; `getByType` honours the cap. */
const getLatestArticlesImpl = cache(
  async function getLatestArticlesImpl(
    limit = 3,
  ): Promise<ArticleDocument[]> {
    if (!isPrismicConfigured) return [];
    try {
      const client = createPrismicClient();
      const response = await client.getByType<ArticleDocument>("article", {
        orderings: articleOrderings,
        pageSize: limit,
        page: 1,
      });
      return response.results;
    } catch (error) {
      console.warn("[prismic] getLatestArticles failed:", error);
      return [];
    }
  },
);

export function getLatestArticles(limit = 3): Promise<ArticleDocument[]> {
  return memoizeServer(`prismic:latest:${limit}`, () =>
    getLatestArticlesImpl(limit),
  );
}

const getArticleImpl = cache(
  async function getArticleImpl(
    uid: string,
  ): Promise<ArticleDocument | null> {
    if (!isPrismicConfigured) return null;
    try {
      const client = createPrismicClient();
      return await client.getByUID<ArticleDocument>("article", uid);
    } catch (error) {
      console.warn("[prismic] getArticle failed:", error);
      return null;
    }
  },
);

export function getArticle(uid: string): Promise<ArticleDocument | null> {
  return memoizeServer(`prismic:article:${uid}`, () => getArticleImpl(uid));
}

const getArticleUIDsImpl = cache(
  async function getArticleUIDsImpl(): Promise<Array<{ uid: string }>> {
    const articles = await getArticles(100);
    return articles
      .map((article) => ({ uid: article.uid }))
      .filter((entry): entry is { uid: string } => Boolean(entry.uid));
  },
);

export function getArticleUIDs(): Promise<Array<{ uid: string }>> {
  return memoizeServer("prismic:article-uids", getArticleUIDsImpl);
}

const getArticlesByCategoryUIDImpl = cache(
  async function getArticlesByCategoryUIDImpl(
    categoryUID: string,
  ): Promise<ArticleDocument[]> {
    if (!isPrismicConfigured) return [];
    try {
      const client = createPrismicClient();
      // Legacy category documents have no UID and store their public slug
      // in `slugs`; resolve by either so old and new category links work.
      const categories =
        await client.getAllByType<CategoryDocument>("category");
      const category = categories.find(
        (doc) =>
          doc.uid === categoryUID || doc.slugs?.includes(categoryUID),
      );
      if (!category) return [];
      return await client.getAllByType<ArticleDocument>("article", {
        predicates: [
          prismic.predicate.at("my.article.categories.category", category.id),
        ],
        orderings: articleOrderings,
      });
    } catch (error) {
      console.warn("[prismic] getArticlesByCategoryUID failed:", error);
      return [];
    }
  },
);

export function getArticlesByCategoryUID(
  categoryUID: string,
): Promise<ArticleDocument[]> {
  return memoizeServer(`prismic:category:${categoryUID}`, () =>
    getArticlesByCategoryUIDImpl(categoryUID),
  );
}

const getArticlesByTagImpl = cache(
  async function getArticlesByTagImpl(
    tag: string,
  ): Promise<ArticleDocument[]> {
    if (!isPrismicConfigured) return [];
    try {
      const client = createPrismicClient();
      return await client.getAllByType<ArticleDocument>("article", {
        predicates: [prismic.predicate.at("document.tags", [tag])],
        orderings: articleOrderings,
      });
    } catch (error) {
      console.warn("[prismic] getArticlesByTag failed:", error);
      return [];
    }
  },
);

export function getArticlesByTag(tag: string): Promise<ArticleDocument[]> {
  return memoizeServer(`prismic:tag:${tag}`, () => getArticlesByTagImpl(tag));
}

async function resolveLinkedDocument<T extends prismic.PrismicDocument>(
  link: prismic.LinkField,
): Promise<T | null> {
  if (!isPrismicConfigured) return null;
  if (link.link_type !== "Document" || !link.id) {
    return null;
  }
  try {
    const client = createPrismicClient();
    return (await client.getByID(link.id as string)) as T;
  } catch {
    return null;
  }
}

/** Resolve an article's `author` link field to the author mega-document. */
const getArticleAuthorImpl = cache(
  async function getArticleAuthorImpl(
    article: ArticleDocument,
  ): Promise<AuthorDocument | null> {
    return resolveLinkedDocument<AuthorDocument>(article.data.author);
  },
);

export function getArticleAuthor(
  article: ArticleDocument,
): Promise<AuthorDocument | null> {
  return memoizeServer(`prismic:author:${article.id}`, () =>
    getArticleAuthorImpl(article),
  );
}

/** Resolve an article's grouped `categories` links to category documents. */
const getArticleCategoriesImpl = cache(
  async function getArticleCategoriesImpl(
    article: ArticleDocument,
  ): Promise<CategoryDocument[]> {
    const resolved = await Promise.all(
      (article.data.categories ?? []).map((entry) =>
        entry.category
          ? resolveLinkedDocument<CategoryDocument>(entry.category)
          : Promise.resolve(null),
      ),
    );
    return resolved.filter((doc): doc is CategoryDocument => doc !== null);
  },
);

export function getArticleCategories(
  article: ArticleDocument,
): Promise<CategoryDocument[]> {
  return memoizeServer(`prismic:categories:${article.id}`, () =>
    getArticleCategoriesImpl(article),
  );
}
