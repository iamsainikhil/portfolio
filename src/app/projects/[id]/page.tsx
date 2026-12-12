import type { Metadata } from "next";
import Link from "next/link";
import { MacbookScreenshot } from "@/components/macbook-screenshot";
import { CompletionConfetti } from "@/components/completion-confetti";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clapperboard,
  Laugh,
} from "lucide-react";
import { LikeButton } from "@/components/like-button";
import { simpleIconSrc, splitTags, techLogoSlug } from "@/lib/content";
import { SITE, SITE_URL } from "@/lib/site";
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

/**
 * Story section heading with a full hover performance: the icon
 * badge flips and fills, a halo glows behind the title, letters
 * wave upward in stagger, a gradient underline sweeps across with
 * a travelling dot, and the whole title tilts slightly. Global
 * reduced-motion CSS collapses the transitions when requested.
 */
function StoryTitle({ title }: { title: string }) {
  const Icon = /behind/i.test(title)
    ? Clapperboard
    : /fun/i.test(title)
      ? Laugh
      : BookOpen;
  return (
    <h2 className="group/title relative flex items-center gap-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-1/2 h-20 w-56 -translate-y-1/2 scale-75 rounded-full bg-terracotta/20 opacity-0 blur-2xl transition duration-500 group-hover/title:scale-125 group-hover/title:opacity-100"
      />
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-terracotta/10 text-terracotta shadow-sm transition-all duration-300 group-hover/title:-rotate-12 group-hover/title:scale-125 group-hover/title:bg-terracotta group-hover/title:text-bone group-hover/title:shadow-lg dark:group-hover/title:text-[#140c0a]">
        <Icon
          className="size-5 transition-transform duration-300 group-hover/title:rotate-12 group-hover/title:scale-110"
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold opacity-0 group-hover/title:animate-ping group-hover/title:opacity-100"
        />
      </span>
      <span className="relative inline-block origin-left transition-all duration-300 group-hover/title:-rotate-1 group-hover/title:text-terracotta">
        {title.split("").map((char, index) => (
          <span
            key={index}
            className="inline-block transition-transform duration-300 group-hover/title:-translate-y-1.5"
            style={{ transitionDelay: `${index * 24}ms` }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
        <span
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-[4px] w-full origin-left scale-x-0 rounded-full bg-gradient-to-r from-terracotta via-gold to-moss transition-transform duration-500 group-hover/title:scale-x-100"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-[3px] left-0 h-2.5 w-2.5 rounded-full bg-terracotta opacity-0 shadow transition-all duration-500 group-hover/title:left-full group-hover/title:opacity-100"
        />
      </span>
    </h2>
  );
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

  const projectLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortInfo,
    url: `${SITE_URL}/projects/${project.id ?? id}`,
    author: { "@type": "Person", name: SITE.name, url: SITE_URL },
    ...(project.tags?.length ? { keywords: project.tags.join(", ") } : {}),
    ...(project.imageUrl ? { image: project.imageUrl } : {}),
  };

  return (
    <article className="mx-auto max-w-7xl px-6 pb-28 pt-12 lg:px-10 lg:pt-20">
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
            {splitTags(project.tags).map((tag) => {
              const slug = techLogoSlug(tag);
              return (
                <Badge
                  key={tag}
                  variant="outline"
                  className="h-auto gap-1.5 rounded-full border-ink/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-moss"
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
                </Badge>
              );
            })}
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
                    "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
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
            <LikeButton
              projectId={id}
              likeDocId={likes[0]?.id ?? null}
              initialCount={likeTotal}
            />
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
                  <StoryTitle title={section.title} />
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectLd) }}
      />
      <CompletionConfetti />
    </article>
  );
}
