import type * as prismic from "@prismicio/client";

/**
 * Custom types ported from the schemas in blog/schemas/*.json
 * (article / category / author). The slice zone keeps the legacy
 * slice types from the old blog (text, content, code, alert, image,
 * banner, embed, meta_information, raw_text) — see ArticleBody.
 *
 * NOTE: these are `type` aliases, not interfaces — the v7 client's
 * PrismicDocument<Data> constraint requires an index signature, which
 * interfaces don't provide implicitly.
 */

export type ArticleSlice = {
  slice_type: string;
  primary: Record<string, unknown>;
  items: Array<Record<string, unknown>>;
};

export type ArticleData = {
  title: prismic.TitleField;
  excerpt: prismic.RichTextField;
  read_time: prismic.KeyTextField;
  article_image: prismic.ImageField;
  created: prismic.DateField;
  modified: prismic.DateField;
  body: prismic.SliceZone;
  categories: prismic.GroupField<{
    category: prismic.LinkField;
    slug: prismic.KeyTextField;
  }>;
  author: prismic.LinkField;
};

export type ArticleDocument = prismic.PrismicDocument<ArticleData, "article">;

export type AuthorData = {
  name: prismic.KeyTextField;
  bio: prismic.RichTextField;
  avatar: prismic.ImageField;
  social_links: prismic.GroupField<{
    platform_name: prismic.KeyTextField;
    platform_url: prismic.KeyTextField;
  }>;
};

export type AuthorDocument = prismic.PrismicDocument<AuthorData, "author">;

export type CategoryData = {
  name: prismic.KeyTextField;
};

export type CategoryDocument = prismic.PrismicDocument<CategoryData, "category">;
