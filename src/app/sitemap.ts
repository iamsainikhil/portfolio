import type { MetadataRoute } from "next";
import * as prismic from "@prismicio/client";
import { getProjects } from "@/lib/data/firestore";
import { getArticles } from "@/lib/prismic/queries";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

// Sitemap: static routes + Firestore projects + Prismic notes/
// categories/tags. Helpers degrade to [], so static routes always ship.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, articles] = await Promise.all([
    getProjects(),
    getArticles(100),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, priority: 1, changeFrequency: "weekly" },
    { url: `${SITE_URL}/about`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${SITE_URL}/resume`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${SITE_URL}/projects`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${SITE_URL}/blog`, priority: 0.9, changeFrequency: "weekly" },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects
    .filter((project) => project.id)
    .map((project) => ({
      url: `${SITE_URL}/projects/${project.id}`,
      priority: 0.7,
      changeFrequency: "monthly" as const,
      ...(project.dateAdded
        ? { lastModified: new Date(project.dateAdded) }
        : {}),
    }));

  const articleRoutes: MetadataRoute.Sitemap = articles
    .filter((article) => article.uid)
    .map((article) => ({
      url: `${SITE_URL}/blog/${article.uid}`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
      ...((article.data.modified || article.data.created)
        ? {
            lastModified: new Date(
              (article.data.modified ||
                article.data.created) as string,
            ),
          }
        : {}),
    }));

  const categorySlugs = new Set<string>();
  const tags = new Set<string>();
  for (const article of articles) {
    for (const group of article.data.categories ?? []) {
      const category = group.category;
      if (
        prismic.isFilled.link(category) &&
        category.link_type === "Document"
      ) {
        // Legacy category documents have no UID and expose their public
        // slug instead; the grouped field also stores it as a fallback.
        const slug = category.uid ?? category.slug ?? group.slug;
        if (slug) categorySlugs.add(slug);
      }
    }
    for (const tag of article.tags ?? []) tags.add(tag);
  }

  const taxonomyRoutes: MetadataRoute.Sitemap = [
    ...[...categorySlugs].map((slug) => ({
      url: `${SITE_URL}/blog/category/${encodeURIComponent(slug)}`,
      priority: 0.6,
      changeFrequency: "weekly" as const,
    })),
    ...[...tags].map((tag) => ({
      url: `${SITE_URL}/blog/tag/${encodeURIComponent(tag)}`,
      priority: 0.6,
      changeFrequency: "weekly" as const,
    })),
  ];

  return [...staticRoutes, ...projectRoutes, ...articleRoutes, ...taxonomyRoutes];
}
