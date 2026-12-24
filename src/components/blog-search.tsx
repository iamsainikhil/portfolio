"use client";

import { useMemo, useState } from "react";
import { ScrollRail } from "@/components/scroll-rail";
import { NoteCard } from "@/components/note-card";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useHashScroll } from "@/lib/use-hash-scroll";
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

// Pull the featured guide into the normal notes list first, keeping its
// display copy override while using the same card as every other note.
function featuredFirst(items: BlogListItem[]): BlogListItem[] {
  const first = items[0];
  if (!first) return items;
  const override = FEATURED_OVERRIDES[first.uid];
  if (!override) return items;
  return [
    {
      ...first,
      title: override.title ?? first.title,
      excerpt: override.excerpt ?? first.excerpt,
      categoryLabel: override.category ?? first.categoryLabel,
    },
    ...items.slice(1),
  ];
}

// Search strip + tag chips + featured/archive listings (client filtering).
export function BlogSearch({ items }: { items: BlogListItem[] }) {
  // Landing from a note page's "All notes" link carries a
  // `#note-<uid>` hash; scroll back to that card instead of the top.
  useHashScroll();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const tags = useMemo(
    () => Array.from(new Set(items.flatMap((item) => item.tags))).slice(0, 6),
    [items],
  );

  const searching = query.trim().length > 0 || tag !== null;
  const allItems = useMemo(() => featuredFirst(items), [items]);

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
              className="w-full rounded-full border-0 bg-transparent pl-8 text-sm text-ink shadow-none placeholder:text-muted-foreground lg:w-80"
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
                <NoteCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
              No notes match, try fewer words or a different tag.
            </p>
          )}
        </section>
      ) : items.length ? (
        <section id="all-notes" className="border-y border-ink/10 bg-gold/10">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <ScrollRail
              label="Writing"
              className="md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
            >
              {allItems.map((item) => (
                <div
                  key={item.id}
                  className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink"
                >
                  <NoteCard item={item} />
                </div>
              ))}
            </ScrollRail>
          </div>
        </section>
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
