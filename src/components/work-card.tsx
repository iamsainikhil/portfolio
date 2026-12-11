import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/lib/firebase/types";
import { cn } from "@/lib/utils";

const CARD_STYLES = [
  {
    span: "lg:col-span-7",
    surface: "bg-moss text-paper",
    artSurface: "bg-paper/10",
    metaBorder: "border-paper/30 text-paper/80",
    year: "text-paper/60",
    description: "text-paper/70",
    link: "text-[#efd9a7]",
  },
  {
    span: "lg:col-span-5",
    surface: "bg-terracotta text-paper",
    artSurface: "bg-paper/10",
    metaBorder: "border-paper/30 text-paper/80",
    year: "text-paper/60",
    description: "text-paper/70",
    link: "text-[#efd9a7]",
  },
  {
    span: "lg:col-span-5",
    surface: "border border-ink/10 bg-gold/20 text-ink",
    artSurface: "bg-gold/20",
    metaBorder: "border-moss/30 text-moss",
    year: "text-muted-foreground",
    description: "text-muted-foreground",
    link: "text-moss",
  },
  {
    span: "lg:col-span-7",
    surface: "border border-ink/10 bg-paper text-ink",
    artSurface: "bg-sage/20",
    metaBorder: "border-ink/20 text-muted-foreground",
    year: "text-muted-foreground",
    description: "text-muted-foreground",
    link: "text-terracotta",
  },
] as const;

function projectYear(project: Project): string {
  if (!project.dateAdded) return "";
  const year = new Date(project.dateAdded).getFullYear();
  return Number.isNaN(year) ? "" : String(year);
}

/**
 * Selected-work card following the Superdesign home/projects layout:
 * alternating 7/5 column spans and colour fields, meta pill + year,
 * artwork panel, title/description, “View case study” link to the
 * project detail page (real Firestore data, not the draft's fixtures).
 */
export function WorkCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const style = CARD_STYLES[index % CARD_STYLES.length];
  const category = (project.tags?.[0] ?? "Project").toUpperCase();
  const year = projectYear(project);
  const href = `/projects/${project.id}`;

  return (
    <article
      data-cursor="View"
      className={cn(
        "project-card group relative overflow-hidden rounded-[2rem] p-7 lg:p-9",
        style.span,
        style.surface,
      )}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <Badge
          variant="outline"
          className={cn(
            "h-auto rounded-full bg-transparent px-3 py-1 font-mono text-[10px] uppercase tracking-widest",
            style.metaBorder,
          )}
        >
          {category}
        </Badge>
        {year ? (
          <span className={cn("font-mono text-sm", style.year)}>{year}</span>
        ) : null}
      </div>

      <Link
        href={href}
        className={cn(
          "relative my-12 flex h-56 items-center justify-center overflow-hidden rounded-[1.5rem] lg:h-64",
          style.artSurface,
        )}
        aria-label={`${project.title} — view case study`}
      >
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 640px"
            className="project-art object-cover transition duration-700"
          />
        ) : (
          <span className="project-art relative flex h-44 w-64 items-center justify-center transition duration-700">
            <span className="absolute h-40 w-40 rounded-full border border-gold/60" />
            <span className="absolute h-28 w-28 rounded-full border border-current/30" />
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-paper shadow-[0_0_40px_rgba(195,154,74,.6)]">
              <Sparkles className="size-6" />
            </span>
          </span>
        )}
      </Link>

      <div className="relative z-10">
        <h3 className="font-display text-4xl font-bold tracking-tight">
          <Link href={href} className="transition group-hover:underline">
            {project.title}
          </Link>
        </h3>
        <p className={cn("mt-3 max-w-lg text-sm leading-6", style.description)}>
          {project.shortInfo}
        </p>
        {project.tags && project.tags.length > 1 ? (
          <p className={cn("mt-3 font-mono text-[11px] uppercase tracking-widest", style.year)}>
            {project.tags.slice(1).join(" · ")}
          </p>
        ) : null}
        <Link
          href={href}
          className={cn(
            "project-link mt-7 inline-flex items-center gap-2 text-sm font-semibold transition",
            style.link,
          )}
        >
          View case study
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
