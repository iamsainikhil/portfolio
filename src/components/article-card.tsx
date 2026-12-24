"use client";

import * as prismic from "@prismicio/client";
import {
  articleCategory,
  articleExcerpt,
  articleTitle,
} from "@/lib/prismic/display";
import type { ArticleDocument } from "@/lib/prismic/types";
import { NoteCard, type NoteCardData } from "@/components/note-card";

function toNoteCardData(article: ArticleDocument): NoteCardData {
  const created = article.data.created ? new Date(article.data.created) : null;
  const image = article.data.article_image;
  const dateShort = created
    ? `${String(created.getMonth() + 1).padStart(2, "0")}.${String(created.getDate()).padStart(2, "0")}.${String(created.getFullYear()).slice(-2)}`
    : "";
  return {
    id: article.id,
    uid: article.uid ?? "",
    title: articleTitle(article) || article.uid || "Untitled",
    excerpt: articleExcerpt(article),
    categoryLabel: articleCategory(article),
    readLabel: article.data.read_time
      ? `${article.data.read_time} min read`
      : "",
    dateShort,
    imageUrl:
      prismic.isFilled.image(image) && image.url ? image.url : undefined,
    imageAlt: prismic.isFilled.image(image) ? image.alt ?? undefined : undefined,
  };
}

/** Notes card rendered from a Prismic article document. */
export function ArticleCard({ article }: { article: ArticleDocument }) {
  return <NoteCard item={toNoteCardData(article)} />;
}
