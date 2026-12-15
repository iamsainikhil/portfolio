import * as prismic from "@prismicio/client";
import type { ArticleDocument } from "./types";

// Display-only copy fixes for legacy Prismic documents written before this
// site existed. CMS edits need a write token, so corrections live here and
// are applied on every surface (cards, listing, detail page, feed, llms.txt).

type ArticleCopy = {
  title?: string;
  excerpt?: string;
  /** Replaces the first document tag, used as the card category label. */
  category?: string;
  /** Full tag list replacement for the detail-page badges. */
  tags?: string[];
};

const ARTICLE_COPY: Record<string, ArticleCopy> = {
  // Tagged "Gatsby" in the CMS even though it walks through Next.js.
  "build-a-blog-using-nextjs-and-prismic": {
    title: "Build a Blog with Next.js & Prismic",
    excerpt:
      "How to structure reusable Slice Machine components, dynamic routing, and fast static builds with Next.js and Prismic.",
    category: "Next.js",
    tags: ["Next.js", "Prismic", "React", "JavaScript", "GraphQL", "Theme UI"],
  },
  "serverless-functions-vercel": {
    excerpt:
      "Practical patterns for building lightweight API routes, managing environment secrets, and deploying zero-config serverless endpoints on Vercel.",
    category: "Architecture",
  },
  "prismic-webhooks": {
    title: "Automating Builds with Prismic Webhooks",
    excerpt:
      "Connecting Prismic publishing events to automated deployment hooks so content updates trigger fresh builds with zero manual steps.",
    category: "Automation",
  },
  "build-a-blog-using-gatsby-and-prismic": {
    title: "Build a Blog with Gatsby & Prismic",
    excerpt:
      "A walkthrough on wiring Gatsby’s GraphQL data layer to Prismic content slices for fast, statically generated editorial sites.",
    category: "Gatsby",
  },
  "themes-using-theme-ui": {
    title: "Build Custom Themes with Theme UI",
    excerpt:
      "Designing token-driven color palettes, typography scales, and dark-mode switches using Theme UI’s constraint-based styling spec.",
    category: "Design Systems",
  },
  // Original excerpt shipped with "built with❤️using React" inline.
  "weather-react-app": {
    title: "Build a Weather Dashboard with React",
    excerpt:
      "Building a responsive weather dashboard in React with current conditions plus 24-hour and 7-day forecasts for any city.",
    category: "React",
  },
};

function copyFor(article: { uid?: string | null }): ArticleCopy {
  if (!article.uid) return {};
  return ARTICLE_COPY[article.uid] ?? {};
}

export function articleTitle(article: ArticleDocument): string {
  return copyFor(article).title ?? prismic.asText(article.data.title);
}

export function articleExcerpt(article: ArticleDocument): string {
  return copyFor(article).excerpt ?? prismic.asText(article.data.excerpt);
}

export function articleTags(article: ArticleDocument): string[] {
  return copyFor(article).tags ?? article.tags ?? [];
}

export function articleCategory(
  article: ArticleDocument,
  fallback = "Note",
): string {
  return copyFor(article).category ?? articleTags(article)[0] ?? fallback;
}
