import * as prismic from "@prismicio/client";
import { createPrismicClient, isPrismicConfigured } from "./client";
import type {
  ArticleDocument,
  AuthorDocument,
  CategoryDocument,
} from "./types";

// Prismic queries mirroring blog/pages. Helpers degrade to null/[]
// on missing config/fetch failure so builds never break on CMS outage.

const articleOrderings: prismic.Ordering[] = [
  { field: "my.article.created", direction: "desc" },
];

export async function getArticles(pageSize = 10): Promise<ArticleDocument[]> {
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
}

/** Newest `limit` articles. `getAllByType` walks every page, so a pageSize
 * cap there still returns the whole archive; `getByType` honours the cap. */
export async function getLatestArticles(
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
}

export async function getArticle(uid: string): Promise<ArticleDocument | null> {
  if (!isPrismicConfigured) return null;
  try {
    const client = createPrismicClient();
    return await client.getByUID<ArticleDocument>("article", uid);
  } catch (error) {
    console.warn("[prismic] getArticle failed:", error);
    return null;
  }
}

export async function getArticleUIDs(): Promise<Array<{ uid: string }>> {
  const articles = await getArticles(100);
  return articles
    .map((article) => ({ uid: article.uid }))
    .filter((entry): entry is { uid: string } => Boolean(entry.uid));
}

export async function getArticlesByCategoryUID(
  categoryUID: string,
): Promise<ArticleDocument[]> {
  if (!isPrismicConfigured) return [];
  try {
    const client = createPrismicClient();
    const category =
      await client.getByUID<CategoryDocument>("category", categoryUID);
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
}

export async function getArticlesByTag(tag: string): Promise<ArticleDocument[]> {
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
export async function getArticleAuthor(
  article: ArticleDocument,
): Promise<AuthorDocument | null> {
  return resolveLinkedDocument<AuthorDocument>(article.data.author);
}

/** Resolve an article's grouped `categories` links to category documents. */
export async function getArticleCategories(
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
}
