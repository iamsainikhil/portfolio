import type * as prismic from "@prismicio/client";

// Types ported from the blog schema JSON files (slice zone: see ArticleBody).
// Type aliases, not interfaces: v7's PrismicDocument<T> needs an index signature.

export type ArticleSlice = {
  slice_type: string;
  primary: Record<string, unknown>;
  items: Array<Record<string, unknown>>;
};

type ArticleData = {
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

type AuthorData = {
  name: prismic.KeyTextField;
  bio: prismic.RichTextField;
  avatar: prismic.ImageField;
  social_links: prismic.GroupField<{
    platform_name: prismic.KeyTextField;
    platform_url: prismic.KeyTextField;
  }>;
};

export type AuthorDocument = prismic.PrismicDocument<AuthorData, "author">;

type CategoryData = {
  name: prismic.KeyTextField;
};

export type CategoryDocument = prismic.PrismicDocument<CategoryData, "category">;
