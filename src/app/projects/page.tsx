import Link from "next/link";
import { getProjects } from "@/lib/data/firestore";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="py-12">
      <h1 className="text-4xl font-bold tracking-tight">Projects</h1>
      <p className="mt-3 text-neutral-400">
        From Firestore (`projects` where `display == true`, newest first) —
        the same query the Angular portfolio used.
      </p>

      {projects.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.id ?? project.title}
              href={`/projects/${project.id}`}
              className="group rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-neutral-600"
            >
              <h2 className="text-lg font-semibold">{project.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                {project.shortInfo}
              </p>
              {project.tags?.length ? (
                <p className="mt-4 text-xs text-neutral-500">
                  {project.tags.join(" · ")}
                </p>
              ) : null}
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-neutral-800 p-6 text-sm text-neutral-500">
          No projects to show. If Firebase env vars are set, check the
          `projects` collection has documents with `display: true`.
        </p>
      )}
    </section>
  );
}
