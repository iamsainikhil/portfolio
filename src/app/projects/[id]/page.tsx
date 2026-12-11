import type { Metadata } from "next";
import Link from "next/link";
import { MacbookScreenshot } from "@/components/macbook-screenshot";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Heart,
} from "lucide-react";
import {
  getApprovedProjectComments,
  getProject,
  getProjectLikes,
  getProjectStory,
  getProjects,
} from "@/lib/data/firestore";
import { MotionReveal } from "@/components/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects
    .filter((project) => project.id)
    .map((project) => ({ id: project.id as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getProject(id);
  return {
    title: project ? `${project.title} | Sai Nikhil` : "Project | Sai Nikhil",
    description: project?.shortInfo,
    openGraph: project?.imageUrl
      ? { images: [project.imageUrl] }
      : undefined,
  };
}

function formatDate(value?: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, story, likes, comments, allProjects] = await Promise.all([
    getProject(id),
    getProjectStory(id),
    getProjectLikes(id),
    getApprovedProjectComments(id),
    getProjects(),
  ]);

  if (!project) notFound();

  const likeTotal = likes.reduce((sum, like) => sum + (like.count ?? 0), 0);
  const year = project.dateAdded
    ? new Date(project.dateAdded).getFullYear()
    : null;
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : undefined;
  const timeline = story[0]?.timeline;

  return (
    <article className="mx-auto max-w-7xl px-6 pb-28 pt-24 lg:px-10 lg:pt-32">
      {/* Single centered column so header, artwork, story, and project
          navigation all share the same left/right edges. */}
      <div className="mx-auto max-w-4xl">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-moss transition hover:text-terracotta"
        >
          <ArrowLeft className="size-4" />
          All projects
        </Link>

        <MotionReveal>
          <div className="mt-10">
          <div className="flex flex-wrap items-center gap-2">
            {(project.tags ?? []).map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="h-auto rounded-full border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-moss"
              >
                {tag}
              </Badge>
            ))}
            {year && !Number.isNaN(year) ? (
              <Badge
                variant="outline"
                className="h-auto rounded-full border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
              >
                {year}
              </Badge>
            ) : null}
          </div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[.95] tracking-[-.055em] text-ink sm:text-6xl lg:text-7xl">
            {project.title}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {project.shortInfo}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  className:
                    "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-paper hover:bg-clay",
                })}
              >
                Visit project
                <ArrowUpRight className="size-4" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                })}
              >
                GitHub
                <ArrowUpRight className="size-4" />
              </a>
            ) : null}
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-sm text-muted-foreground">
              <Heart className="size-4 text-terracotta" aria-hidden="true" />
              {likeTotal} {likeTotal === 1 ? "like" : "likes"}
            </span>
          </div>
        </div>
      </MotionReveal>

      {project.imageUrl ? (
        <MotionReveal delay={0.1}>
          <div className="mt-12">
            <MacbookScreenshot
              src={project.imageUrl}
              alt={`${project.title} screenshot`}
              priority
              className="max-w-4xl"
            />
          </div>
        </MotionReveal>
      ) : null}

      <div>
        {story.map((entry) =>
          entry.data?.length ? (
            <section key={entry.id} className="mt-16">
              {entry.data.map((section) => (
                <div key={section.title} className="mb-12">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    {section.title}
                  </h2>
                  <div
                    className="mt-4 leading-8 text-ink/80 [&_p]:mb-4"
                    // First-party Firestore HTML from the Angular site.
                    dangerouslySetInnerHTML={{ __html: section.info }}
                  />
                </div>
              ))}
            </section>
          ) : null,
        )}

        {timeline ? (
          <section className="mt-16 rounded-[2rem] border border-ink/10 bg-paper p-8">
            <h2 className="font-display text-2xl font-bold text-ink">Timeline</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                  Started
                </div>
                <div className="mt-2 font-semibold text-ink">
                  {formatDate(timeline.startDate)}
                </div>
                {timeline.startInfo ? (
                  <div
                    className="mt-2 text-sm leading-6 text-muted-foreground [&_p]:mb-3"
                    dangerouslySetInnerHTML={{ __html: timeline.startInfo }}
                  />
                ) : null}
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                  Wrapped up
                </div>
                <div className="mt-2 font-semibold text-ink">
                  {formatDate(timeline.endDate)}
                </div>
                {timeline.endInfo ? (
                  <div
                    className="mt-2 text-sm leading-6 text-muted-foreground [&_p]:mb-3"
                    dangerouslySetInnerHTML={{ __html: timeline.endInfo }}
                  />
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        {comments.length ? (
          <section className="mt-16">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Comments
            </h2>
            <div className="mt-6 grid gap-4">
              {comments.map((comment) => (
                <blockquote
                  key={comment.id}
                  className="rounded-[1.5rem] border border-ink/10 bg-paper p-6"
                >
                  <p className="leading-7 text-ink/85">{comment.message}</p>
                  <footer className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-moss">{comment.name}</span>
                    {comment.dateAdded ? (
                      <span>· {formatDate(comment.dateAdded)}</span>
                    ) : null}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        ) : null}
      </div>

      {(prevProject || nextProject) ? (
        <nav
          aria-label="More projects"
          className="mt-20 grid gap-4 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.id}`}
              className="group rounded-[1.5rem] border border-ink/10 bg-paper p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
                Previous
              </span>
              <span className="mt-3 block font-display text-xl font-bold text-ink group-hover:text-terracotta">
                {prevProject.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.id}`}
              data-cursor="Next"
              className="group rounded-[1.5rem] border border-ink/10 bg-paper p-6 text-right transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Next
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-3 block font-display text-xl font-bold text-ink group-hover:text-terracotta">
                {nextProject.title}
              </span>
            </Link>
          ) : null}
        </nav>
      ) : null}
      </div>
    </article>
  );
}
