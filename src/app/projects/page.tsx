import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Layers,
  NotebookPen,
} from "lucide-react";
import { PROJECTS_HERO } from "@/lib/content";
import { getProjects } from "@/lib/data/firestore";
import { MotionReveal } from "@/components/motion-reveal";
import { ProjectSearch } from "@/components/project-search";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
import { buttonVariants } from "@/components/ui/button";

export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_.8fr]">
          <div>
            <MotionReveal y={16}>
              <HeroEyebrow icon={Layers}>{PROJECTS_HERO.eyebrow}</HeroEyebrow>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.9] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7.2rem]">
                {PROJECTS_HERO.titleTop}
                <br />
                <span className="relative inline-block font-display text-moss">
                  {PROJECTS_HERO.titleAccent}
                  <Squiggle />
                </span>
              </h1>
            </MotionReveal>
            <MotionReveal delay={0.2}>
              <p className="mt-9 max-w-xl text-lg leading-8 text-muted-foreground">
                {PROJECTS_HERO.subcopy}
              </p>
            </MotionReveal>
            <MotionReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
                  })}
                >
                  Browse all projects
                  <ArrowDownRight className="size-4" />
                </a>
                <a
                  href="https://github.com/iamsainikhil"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  More projects on GitHub
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.25} y={32}>
            <HeroVisual
              size="about"
              centerTop="built &"
              centerScript="shipped"
              badgeText={
                <>
                  live · web
                  <br />
                  applications
                </>
              }
              noteScript="open"
              noteText="source · real users."
            >
              <HeroWebGL />
            </HeroVisual>
          </MotionReveal>
        </div>
      </section>
      <ProjectSearch projects={projects} />
      <section className="border-t border-ink/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-20">
          <MotionReveal>
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Keep Exploring
              </div>
              <h2 className="font-display text-4xl font-bold leading-none tracking-[-.055em] text-ink sm:text-5xl">
                Want the story behind the{" "}
                <span className="font-display text-moss">
                  code?
                </span>
              </h2>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/blog"
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                })}
              >
                Read notes
                <NotebookPen className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/resume"
                className={buttonVariants({
                  className:
                    "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
                })}
              >
                View resume
                <FileText className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
