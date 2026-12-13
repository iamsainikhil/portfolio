import * as prismic from "@prismicio/client";
import { enableAutoPreviews } from "@prismicio/next";

// Prismic client for `iamsainikhil-blog` (same repo as the legacy blog/ app).
// Repo name via PRISMIC_REPOSITORY_NAME; PRISMIC_ACCESS_TOKEN is server-only
// (empty is fine while the repository is public).
export const repositoryName =
  process.env.PRISMIC_REPOSITORY_NAME || "iamsainikhil-blog";

export const isPrismicConfigured = Boolean(repositoryName);

// Manual route resolver (v7 has no createRouteResolver):
// article -> /blog/:uid, category -> /blog/category/:uid, tag -> /blog/tag/:uid.
export const linkResolver: prismic.LinkResolverFunction = (link) => {
  const { type, uid } = link as { type?: string; uid?: string };
  if (!uid) return null;
  switch (type) {
    case "article":
      return `/blog/${uid}`;
    case "category":
      return `/blog/category/${uid}`;
    case "tag":
      return `/blog/tag/${uid}`;
    default:
      return null;
  }
};

export function createPrismicClient() {
  // v7 createClient takes no linkResolver; pass it to rendering components.
  const client = prismic.createClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN || undefined,
  });

  // Preview cookie auto-applies; safe outside request context (no-op).
  try {
    enableAutoPreviews({ client });
  } catch {
    // No request context (e.g. plain build-time fetch), ignore.
  }

  return client;
}
