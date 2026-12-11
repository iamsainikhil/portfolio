import { Layers } from "lucide-react";
import { getProjects } from "@/lib/data/firestore";
import { MotionReveal } from "@/components/motion-reveal";
import { WorkCard } from "@/components/work-card";
import { HeroEyebrow, Squiggle } from "@/components/decorations";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 pt-28 lg:px-10 lg:pb-28 lg:pt-32">
      <MotionReveal>
        <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <HeroEyebrow icon={Layers}>Projects</HeroEyebrow>
            <h1 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl lg:text-7xl">
              Work I’ve
              <br />
              <span className="relative inline-block font-script font-normal tracking-normal text-moss">
                helped grow.
                <Squiggle className="-bottom-6" />
              </span>
            </h1>
          </div>
          <p className="max-w-sm text-base leading-7 text-muted-foreground">
            Everything here is live. Open a project to read its story, or
            jump straight to the app.
          </p>
        </div>
      </MotionReveal>

      {projects.length ? (
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <MotionReveal
              key={project.id ?? project.title}
              delay={(index % 2) * 0.08}
            >
              <WorkCard project={project} index={index} />
            </MotionReveal>
          ))}
        </div>
      ) : (
        <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
          No projects to show yet. Check the `projects` collection has
          documents with `display: true`.
        </p>
      )}
    </section>
  );
}
