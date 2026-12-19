import { MacbookScreenshot } from "@/components/macbook-screenshot";
import { PrefetchLink } from "@/components/prefetch-link";
import { Sparkles } from "lucide-react";
import type { Project } from "@/lib/firebase/types";
import {
  PROJECT_CARD_BLURBS,
  projectCardTags,
  simpleIconSrc,
  techLogoSlug,
} from "@/lib/content";
import { cn } from "@/lib/utils";

// Accent cycle mirroring notes cards: colour stays an accent (never
// a full-bleed bg) so screenshots stay the focus at uniform height.
const ACCENTS = [
  {
    link: "text-terracotta",
    hoverTitle: "group-hover:text-terracotta",
    art: "bg-terracotta/10",
    cursor: "#C96F52",
  },
  {
    link: "text-clay",
    hoverTitle: "group-hover:text-clay",
    art: "bg-clay/10",
    cursor: "#A84F3B",
  },
  {
    link: "text-moss",
    hoverTitle: "group-hover:text-moss",
    art: "bg-sage/20",
    cursor: "#526B53",
  },
  {
    link: "text-gold",
    hoverTitle: "group-hover:text-gold",
    art: "bg-gold/20",
    cursor: "#8C6A2F",
  },
] as const;

export function WorkCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const accent = ACCENTS[index % ACCENTS.length];
  const href = `/projects/${project.id}`;
  // Cap the stack at the core tools: a badge wall buries the lead line.
  const tags = projectCardTags(project).slice(0, 4);
  // Card-first blurb (falls back to the Firestore intro when unmapped).
  const blurb =
    PROJECT_CARD_BLURBS[project.id ?? ""] ?? project.shortInfo;

  return (
    <article
      // Anchor target for the detail page's "All projects" back link
      // (`/projects#project-<id>`), so returning lands on this card.
      id={project.id ? `project-${project.id}` : undefined}
      data-cursor="View"
      data-cursor-accent={accent.cursor}
      className="project-card group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[2rem] border border-ink/10 bg-paper p-7 text-ink shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl lg:p-9"
    >
      {/* Stretched overlay link: whole card opens the project. */}
      <PrefetchLink
        href={href}
        prefetch={true}
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0"
      />
      <PrefetchLink
        href={href}
        prefetch={true}
        className="relative z-10 mb-8 mt-2 block"
        aria-label={`${project.title}, view project`}
      >
        {project.imageUrl ? (
          <MacbookScreenshot
            src={project.imageUrl}
            alt={`${project.title} screenshot`}
            className="transition duration-700"
          />
        ) : (
          <span
            className={cn(
              "project-art relative mx-auto flex h-56 w-full max-w-[560px] items-center justify-center overflow-hidden rounded-[1.5rem] transition duration-700 lg:h-64",
              accent.art,
            )}
          >
            <span className="absolute h-40 w-40 rounded-full border border-gold/60" />
            <span className="absolute h-28 w-28 rounded-full border border-moss/30" />
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-bone shadow-[0_0_40px_rgba(195,154,74,.6)] dark:text-[#140c0a]">
              <Sparkles className="size-6" />
            </span>
          </span>
        )}
      </PrefetchLink>

      {/* pointer-events-none: this block sits above the stretched
          overlay link, so without it every empty gap in the text
          area (right of the title, above "View project", around
          the chips) swallowed clicks. Only the real links opt back
          in; gaps fall through to the overlay and navigate. */}
      <div className="pointer-events-none relative z-10 flex flex-1 flex-col">
        <h3 className="line-clamp-2 min-h-[4.5rem] font-display text-3xl font-bold leading-[1.125] tracking-tight">
          <PrefetchLink
            href={href}
        prefetch={true}
            className={cn(
              "pointer-events-auto transition group-hover:underline",
              accent.link,
            )}
          >
            {project.title}
          </PrefetchLink>
        </h3>
        <p className="mt-3 line-clamp-2 min-h-[3.25rem] max-w-lg text-sm leading-6 text-muted-foreground">
          <PrefetchLink href={href}
        prefetch={true} className="pointer-events-auto block">
            {blurb}
          </PrefetchLink>
        </p>
        {tags.length ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => {
              const slug = techLogoSlug(tag);
              return (
                <span
                  key={tag}
                  className="project-chip inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-ink/70 dark:bg-elevated"
                >
                  {slug ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={simpleIconSrc(slug)}
                      alt=""
                      width={14}
                      height={14}
                      loading="lazy"
                      className="h-3.5 w-3.5 dark:brightness-0 dark:invert"
                    />
                  ) : null}
                  {tag}
                </span>
              );
            })}
          </div>
        ) : (
          <p className="mt-4 min-h-[1.75rem]" aria-hidden="true" />
        )}
        <PrefetchLink
          href={href}
        prefetch={true}
          className={cn(
            "project-link pointer-events-auto relative z-10 mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold transition hover:text-clay",
            accent.link,
          )}
        >
          View project
        </PrefetchLink>
      </div>
    </article>
  );
}
