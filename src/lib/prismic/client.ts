import * as prismic from "@prismicio/client";
import { enableAutoPreviews } from "@prismicio/next";

/**
 * Prismic client for the existing `iamsainikhil-blog` repository (the
 * same one the old `blog/` Next.js app used). Modern replacement for
 * blog/prismic-configuration.js, which used the legacy
 * `prismic-javascript` v3 client.
 *
 * - Repository name comes from PRISMIC_REPOSITORY_NAME (public).
 * - PRISMIC_ACCESS_TOKEN is server-only — never NEXT_PUBLIC_.
 *   (blog/.env defines PRISMIC_ACCESS_TOKEN while its code read
 *   PRISMIC_TOKEN; this scaffold standardizes on PRISMIC_ACCESS_TOKEN.
 *   Empty is fine while the repository is public.)
 */
export const repositoryName =
  process.env.PRISMIC_REPOSITORY_NAME || "iamsainikhil-blog";

export const isPrismicConfigured = Boolean(repositoryName);

/**
 * Manual route resolver (the v7 client no longer ships
 * createRouteResolver): article -> /blog/:uid,
 * category -> /blog/category/:uid, tag -> /blog/tag/:uid —
 * mirroring blog/prismic-configuration.js linkResolver/hrefResolver,
 * with the /blog prefix added.
 */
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
  // NOTE: @prismicio/client v7's createClient no longer accepts a
  // linkResolver — pass `linkResolver` to the rendering components
  // (PrismicNextLink / PrismicRichText) and to redirectToPreviewURL.
  const client = prismic.createClient(repositoryName, {
    accessToken: process.env.PRISMIC_ACCESS_TOKEN || undefined,
  });

  // Drafts/previews: when a preview cookie is present, queries
  // automatically use the preview ref. Safe to attempt everywhere —
  // outside a request context it simply does nothing.
  try {
    enableAutoPreviews({ client });
  } catch {
    // No request context (e.g. plain build-time fetch) — ignore.
  }

  return client;
}
