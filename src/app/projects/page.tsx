import { getProjects } from "@/lib/data/firestore";
import { MotionReveal } from "@/components/motion-reveal";
import { WorkCard } from "@/components/work-card";
import { cn } from "@/lib/utils";

export const revalidate = 60;

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
      <MotionReveal>
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
              01 · Selected work
            </div>
            <h1 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl lg:text-7xl">
              Things I’ve
              <br />
              <span className="font-script font-normal tracking-normal text-moss">
                helped grow.
              </span>
            </h1>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">
            A collection of digital products, identities, and experiments
            made with generous teams and curious minds.
          </p>
        </div>
      </MotionReveal>

      {projects.length ? (
        <div className="grid gap-6 lg:grid-cols-12">
          {projects.map((project, index) => (
            <MotionReveal
              key={project.id ?? project.title}
              delay={(index % 4) * 0.08}
              className={cn(SPANS[index % SPANS.length])}
            >
              <WorkCard project={project} index={index} />
            </MotionReveal>
          ))}
        </div>
      ) : (
        <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
          No projects to show yet. If Firebase is configured, check the
          `projects` collection has documents with `display: true`.
        </p>
      )}
    </section>
  );
}
