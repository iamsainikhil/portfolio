import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  getApprovedProjectComments,
  getProject,
  getProjectLikes,
  getProjectStory,
  getProjects,
} from "@/lib/data/firestore";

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
    title: project ? `${project.title} — Sai Nikhil` : "Project — Sai Nikhil",
    description: project?.shortInfo,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, story, likes, comments] = await Promise.all([
    getProject(id),
    getProjectStory(id),
    getProjectLikes(id),
    getApprovedProjectComments(id),
  ]);

  if (!project) notFound();

  const likeTotal = likes.reduce((sum, like) => sum + (like.count ?? 0), 0);

  return (
    <article className="py-12">
      <h1 className="text-4xl font-bold tracking-tight">{project.title}</h1>
      <p className="mt-4 max-w-2xl text-neutral-300">{project.shortInfo}</p>

      <div className="mt-6 flex flex-wrap gap-4 text-sm">
        {project.url ? (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-neutral-100 px-4 py-2 font-medium text-neutral-950"
          >
            Visit project
          </a>
        ) : null}
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-neutral-700 px-4 py-2 text-neutral-200"
          >
            GitHub
          </a>
        ) : null}
        <span className="self-center text-neutral-500">♥ {likeTotal}</span>
      </div>

      {project.imageUrl ? (
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={1200}
          height={630}
          className="mt-8 w-full rounded-2xl border border-neutral-800 object-cover"
        />
      ) : null}

      {story.map((entry) =>
        entry.data?.length ? (
          <section key={entry.id} className="mt-12">
            {entry.data.map((section) => (
              <div key={section.title} className="mb-8">
                <h2 className="text-2xl font-semibold">{section.title}</h2>
                <div
                  className="mt-3 text-neutral-300 [&_p]:mb-4"
                  dangerouslySetInnerHTML={{ __html: section.info }}
                />
              </div>
            ))}
          </section>
        ) : null,
      )}

      {story[0]?.timeline ? (
        <section className="mt-12 rounded-2xl border border-neutral-800 p-6">
          <h2 className="text-xl font-semibold">Timeline</h2>
          <p className="mt-3 text-sm text-neutral-400">
            {story[0].timeline.startDate} — {story[0].timeline.endDate}
          </p>
        </section>
      ) : null}

      {comments.length ? (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Comments</h2>
          <div className="mt-4 grid gap-4">
            {comments.map((comment) => (
              <blockquote
                key={comment.id}
                className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6"
              >
                <p className="text-neutral-200">{comment.message}</p>
                <footer className="mt-3 text-sm text-neutral-500">
                  {comment.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
