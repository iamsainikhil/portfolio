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
  // Category documents in this repository predate the UID field: they
  // carry their public slug in `slugs` (exposed as `slug` by Prismic's
  // documentToLinkField), so fall back to it when `uid` is missing.
  const { type, uid, slug } = link as {
    type?: string;
    uid?: string;
    slug?: string;
  };
  const id = uid ?? slug;
  if (!id) return null;
  switch (type) {
    case "article":
      return `/blog/${id}`;
    case "category":
      return `/blog/category/${id}`;
    case "tag":
      return `/blog/tag/${id}`;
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
