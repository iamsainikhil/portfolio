"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { BLOG_HERO } from "@/lib/content";
import { cn } from "@/lib/utils";

export interface BlogListItem {
  id: string;
  uid: string;
  title: string;
  excerpt: string;
  /** First Prismic tag, or "Notes". */
  categoryLabel: string;
  /** e.g. "8 min read" (empty when unknown). */
  readLabel: string;
  dateLabel: string;
  dateShort: string;
  tags: string[];
  imageUrl?: string;
  imageAlt?: string;
}

// Display overrides by uid; search still runs on raw Prismic text/tags.
interface ArticleOverride {
  title?: string;
  excerpt?: string;
  category?: string;
}

const FEATURED_OVERRIDES: Record<string, ArticleOverride> = {
  "build-a-blog-using-nextjs-and-prismic": {
    title: "Build a Blog with Next.js & Prismic",
    excerpt:
      "End-to-end guide to modeling composable content slices, configuring dynamic routes, and shipping a fast static blog with Next.js and Prismic.",
    category: "Tutorial · Next.js & Prismic",
  },
};

const ARTICLE_OVERRIDES: Record<string, ArticleOverride> = {
  "build-a-blog-using-nextjs-and-prismic": {
    title: "Build a Blog with Next.js & Prismic",
    excerpt:
      "How to structure reusable Slice Machine components, dynamic routing, and fast static builds with Next.js and Prismic.",
    category: "Next.js",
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
  "weather-react-app": {
    title: "Build a Weather Dashboard with React",
    excerpt:
      "Fetching live forecast telemetry from the OpenWeather API, handling async loading states cleanly, and rendering responsive weather cards in React.",
    category: "React",
  },
};

function ArchiveCard({ item }: { item: BlogListItem }) {
  const override = ARTICLE_OVERRIDES[item.uid];
  const title = override?.title ?? item.title;
  const excerpt = override?.excerpt ?? item.excerpt;
  const category = override?.category ?? item.categoryLabel;
  return (
    <article
      data-cursor="Read"
      className="article-card group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-paper p-7 text-ink shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl"
    >
      <Link
        href={`/blog/${item.uid}`}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0"
      />
      <div className="flex items-center justify-between gap-3">
        <span className="rounded-full bg-terracotta/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-terracotta">
          {category}
        </span>
        <span className="font-mono text-[10px] text-muted-foreground">
          {item.dateShort}
        </span>
      </div>

      <Link
        href={`/blog/${item.uid}`}
        className="relative my-8 block aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-cream ring-1 ring-ink/10"
        aria-label={`${title}, read note`}
      >
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt={item.imageAlt || title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="article-art object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <span className="article-art absolute left-1/2 top-1/2 block h-32 w-48 -translate-x-1/2 -translate-y-1/2 transition duration-700">
            <span className="absolute left-1/2 top-1/2 h-28 w-44 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-moss/60" />
            <span className="absolute left-1/2 top-1/2 h-20 w-28 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-terracotta/60" />
            <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
          </span>
        )}
      </Link>

      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {item.readLabel || "Note"}
        {item.dateLabel ? ` · ${item.dateLabel}` : ""}
      </div>
      <h3 className="mt-4 line-clamp-2 min-h-[4.5rem] font-display text-3xl font-bold leading-tight tracking-tight text-ink transition group-hover:text-terracotta">
        <Link href={`/blog/${item.uid}`}>{title}</Link>
      </h3>
      {excerpt ? (
        <p className="mt-4 line-clamp-2 min-h-[3.25rem] text-sm leading-6 text-muted-foreground">
          <Link href={`/blog/${item.uid}`} className="block">
            {excerpt}
          </Link>
        </p>
      ) : null}
      <Link
        href={`/blog/${item.uid}`}
        className="read-link relative z-10 mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-moss transition hover:text-terracotta"
      >
        Read note
      </Link>
    </article>
  );
}

function FeaturedCard({ item, total }: { item: BlogListItem; total: number }) {
  const override = FEATURED_OVERRIDES[item.uid];
  const title = override?.title ?? item.title;
  const excerpt = override?.excerpt ?? item.excerpt;
  const category = override?.category ?? item.categoryLabel;
  const meta = [item.readLabel, item.dateLabel].filter(Boolean).join(" · ");
  return (
    <article
      data-cursor="Read"
      className="group relative overflow-hidden rounded-[2rem] border border-ink/10 bg-paper text-ink shadow-sm transition hover:shadow-xl"
    >
      <Link
        href={`/blog/${item.uid}`}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0"
      />
      <div className="grid items-center gap-8 p-7 lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:p-10">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-terracotta/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-terracotta">
              {category}
            </span>
            {meta ? (
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {meta}
              </span>
            ) : null}
          </div>
          <h3 className="mt-6 font-display text-4xl font-bold leading-[1.02] tracking-[-.04em] transition group-hover:text-terracotta lg:text-5xl">
            <Link href={`/blog/${item.uid}`}>{title}</Link>
          </h3>
          {excerpt ? (
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              <Link href={`/blog/${item.uid}`} className="block">
                {excerpt}
              </Link>
            </p>
          ) : null}
          <Link
            href={`/blog/${item.uid}`}
            className="relative z-10 mt-8 inline-flex items-center gap-1.5 border-b-2 border-gold pb-2 text-sm font-semibold text-moss transition hover:text-terracotta"
          >
            Read the full note
          </Link>
        </div>

        <Link
          href={`/blog/${item.uid}`}
          className="relative block aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-cream ring-1 ring-ink/10"
          aria-label={`${title}, read note`}
        >
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.imageAlt || title}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
              className="article-art object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          ) : (
            <span className="article-art absolute left-1/2 top-1/2 block h-56 w-56 -translate-x-1/2 -translate-y-1/2 transition duration-700">
              <span className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60" />
              <span className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-moss/40" />
              <span className="organic-blob absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 bg-terracotta shadow-[0_0_45px_rgba(201,111,82,.45)]" />
            </span>
          )}
        </Link>
      </div>
      <span className="sr-only">Featured guide 1 of {total}</span>
    </article>
  );
}

// Search strip + tag chips + featured/archive listings (client filtering).
export function BlogSearch({ items }: { items: BlogListItem[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const tags = useMemo(
    () => Array.from(new Set(items.flatMap((item) => item.tags))).slice(0, 6),
    [items],
  );

  const searching = query.trim().length > 0 || tag !== null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (tag && !item.tags.includes(tag)) return false;
      if (!q) return true;
      return [item.title, item.excerpt, item.categoryLabel, ...item.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [items, query, tag]);

  return (
    <>
      <section className="border-y border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="relative flex w-full max-w-md items-center">
            <Search
              className="pointer-events-none absolute left-1 size-5 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="notes-search" className="sr-only">
              Search notes
            </label>
            <Input
              id="notes-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notes by topic, stack, or keyword..."
              className="w-full border-0 bg-transparent pl-8 text-sm text-ink shadow-none placeholder:text-muted-foreground focus-visible:ring-0 lg:w-80"
            />
          </div>

          {tags.length ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
              <button
                type="button"
                onClick={() => setTag(null)}
                aria-pressed={tag === null}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition",
                  tag === null
                    ? "bg-ink text-cream hover:bg-moss dark:hover:bg-sage"
                    : "border border-ink/15 text-muted-foreground hover:border-terracotta hover:text-terracotta",
                )}
              >
                All notes
              </button>
              {tags.map((itemTag) => (
                <button
                  key={itemTag}
                  type="button"
                  onClick={() => setTag(tag === itemTag ? null : itemTag)}
                  aria-pressed={tag === itemTag}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold capitalize transition",
                    tag === itemTag
                      ? "bg-ink text-cream hover:bg-moss dark:hover:bg-sage"
                      : "border border-ink/15 text-muted-foreground hover:border-terracotta hover:text-terracotta",
                  )}
                >
                  {itemTag}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {searching ? (
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="mb-10 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
            {query.trim() ? ` for “${query.trim()}”` : ""}
            {tag ? ` in ${tag}` : ""}
          </div>
          {filtered.length ? (
            <div className="grid gap-6 md:grid-cols-2">
              {filtered.map((item) => (
                <ArchiveCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
              No notes match, try fewer words or a different tag.
            </p>
          )}
        </section>
      ) : items.length ? (
        <>
          <section id="featured-note" className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <div className="mb-10 flex items-center justify-between gap-4">
              <div>
                <div className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                  Featured Guide
                </div>
                <h2 className="font-display text-4xl font-bold tracking-[-.05em] text-ink sm:text-5xl">
                  Start here.
                </h2>
              </div>
            </div>
            <FeaturedCard item={items[0]} total={items.length} />
          </section>

          <section id="all-notes" className="border-y border-ink/10 bg-gold/10">
            <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <div className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                    {BLOG_HERO.archiveEyebrow}
                  </div>
                  <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                    {BLOG_HERO.archiveTitleTop}
                    <br />
                    <span className="font-script font-normal tracking-normal text-moss">
                      {BLOG_HERO.archiveTitleAccent}
                    </span>
                  </h2>
                </div>
                <p className="max-w-sm text-sm leading-6 text-muted-foreground">
                  {BLOG_HERO.archiveCaption}
                </p>
              </div>

              {/* Featured guide (items[0]) excluded so it doesn't repeat here. */}
              <div className="grid gap-6 md:grid-cols-2">
                {items.slice(1).map((item) => (
                  <ArchiveCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
            No articles loaded yet. Check the Prismic env vars in
            `.env.local` / Vercel.
          </p>
        </section>
      )}
    </>
  );
}
