"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { MotionReveal } from "@/components/motion-reveal";
import { WorkCard } from "@/components/work-card";
import { ScrollRail } from "@/components/scroll-rail";
import { PROJECT_EXTRA_TAGS, projectCardTags } from "@/lib/content";
import type { Project } from "@/lib/firebase/types";
import { useHashScroll } from "@/lib/use-hash-scroll";
import { cn } from "@/lib/utils";

// /projects search + tag filter, mirroring BlogSearch (client-side).
export function ProjectSearch({ projects }: { projects: Project[] }) {
  // Landing from a project page's "All projects" link carries a
  // `#project-<id>` hash; scroll back to that card instead of the top.
  useHashScroll();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const tags = useMemo(
    () =>
      // Extra tags lead so they survive the 6-tag cap.
      Array.from(
        new Set([
          ...Object.values(PROJECT_EXTRA_TAGS).flat(),
          ...projects.flatMap((project) => projectCardTags(project)),
        ]),
      ).slice(0, 6),
    [projects],
  );

  const searching = query.trim().length > 0 || tag !== null;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (tag && !projectCardTags(project).includes(tag)) return false;
      if (!q) return true;
      return [project.title, project.shortInfo, ...projectCardTags(project)]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [projects, query, tag]);

  const chipClass = (active: boolean) =>
    cn(
      "rounded-full px-4 py-2 text-xs font-semibold transition",
      active
        ? "bg-ink text-cream hover:bg-moss dark:hover:bg-sage"
        : "border border-ink/15 text-muted-foreground hover:border-terracotta hover:text-terracotta",
    );

  return (
    <>
      <section className="border-y border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="relative flex w-full max-w-md items-center">
            <Search
              className="pointer-events-none absolute left-1 size-5 text-muted-foreground"
              aria-hidden="true"
            />
            <label htmlFor="projects-search" className="sr-only">
              Search projects
            </label>
            <Input
              id="projects-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects by name, stack, or feature..."
              className="w-full border-0 bg-transparent pl-8 text-sm text-ink shadow-none placeholder:text-muted-foreground focus-visible:ring-0 lg:w-80"
            />
          </div>

          {tags.length ? (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by tag">
              <button
                type="button"
                onClick={() => setTag(null)}
                aria-pressed={tag === null}
                className={chipClass(tag === null)}
              >
                All projects
              </button>
              {tags.map((itemTag) => (
                <button
                  key={itemTag}
                  type="button"
                  onClick={() => setTag(tag === itemTag ? null : itemTag)}
                  aria-pressed={tag === itemTag}
                  className={cn(chipClass(tag === itemTag), "capitalize")}
                >
                  {itemTag}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-16 pt-16 lg:px-10 lg:pb-20 lg:pt-20"
      >
        {searching ? (
          <div className="mb-10 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
            {filtered.length} {filtered.length === 1 ? "result" : "results"}
            {query.trim() ? ` for “${query.trim()}”` : ""}
            {tag ? ` in ${tag}` : ""}
          </div>
        ) : null}

        {projects.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
            No projects to show yet. Check the `projects` collection has
            documents with `display: true`.
          </p>
        ) : filtered.length ? (
          <MotionReveal>
            {/* Keyed by the filter state so the rail resets to the
                first result when the query or tag changes. */}
            <ScrollRail
              key={searching ? `filtered:${tag ?? ""}:${query}` : "all"}
              label="Projects"
              className="md:mx-0 md:grid md:snap-none md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0"
            >
              {filtered.map((project, index) => (
                <div
                  key={project.id ?? project.title}
                  className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink"
                >
                  <WorkCard project={project} index={index} />
                </div>
              ))}
            </ScrollRail>
          </MotionReveal>
        ) : (
          <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
            No projects match, try fewer words or a different tag.
          </p>
        )}
      </section>
    </>
  );
}
