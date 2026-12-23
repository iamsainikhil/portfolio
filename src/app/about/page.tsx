import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  CodeXml,
  FileText,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import {
  ABOUT_HERO,
  ABOUT_INTRO,
  ABOUT_INTRO_2,
  ABOUT_INTRO_3,
} from "@/lib/content";
import { TinkererWorkbench } from "@/components/tinkerer-workbench";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
import { ScrollRail } from "@/components/scroll-rail";
import { buttonVariants } from "@/components/ui/button";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About | Sai Nikhil",
  description:
    "About Sai Nikhil, Senior Software Engineer at Squarespace. Architecture leadership, experimentation, and AI developer tooling.",
};

export default function AboutPage() {

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-12 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <MotionReveal y={16}>
              <HeroEyebrow icon={Sparkles}>{ABOUT_HERO.eyebrow}</HeroEyebrow>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.92] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7rem]">
                {ABOUT_HERO.titleTop}{" "}
                <span className="relative inline-block text-terracotta">
                  {ABOUT_HERO.titleAccent}
                  <Squiggle />
                </span>
                <br />
                <span className="font-display text-moss">
                  {ABOUT_HERO.titleBottom}
                </span>
              </h1>
            </MotionReveal>

            <MotionReveal delay={0.2}>
              <p className="mt-10 max-w-xl text-lg leading-8 text-muted-foreground">
                {ABOUT_HERO.subcopy}
              </p>
            </MotionReveal>

            <MotionReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#work"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
                  })}
                >
                  Explore my work
                  <ArrowDownRight className="size-4" />
                </Link>
                <Link
                  href="/resume"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  View resume
                  <FileText className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.25} y={32}>
            <HeroVisual
              size="about"
              centerTop="build"
              centerScript="with care"
              badgeText={
                <>
                  ship · learn ·
                  <br />
                  repeat
                </>
              }
              noteScript="code"
              noteText="should feel human."
            >
              <HeroWebGL />
            </HeroVisual>
          </MotionReveal>
        </div>
      </section>
      <section className="border-b border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-2 lg:px-10">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-clay">
              <CodeXml className="size-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Focus
              </div>
              <div className="mt-1 font-semibold text-moss">
                Architecture · Experimentation · AI Tooling
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/25 text-moss">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Currently
              </div>
              <div className="mt-1 font-semibold text-moss">
                Senior Software Engineer at Squarespace
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.05fr_.95fr]">
          <div className="max-w-3xl">
          <MotionReveal>
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                The short version
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                A builder of{" "}
                <span className="font-display text-moss">
                  useful
                </span>{" "}
                software.
              </h2>
            </div>
          </MotionReveal>

            <div className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
              <p>{ABOUT_INTRO}</p>
              <p className="mt-6">{ABOUT_INTRO_2}</p>
              <p className="mt-6">{ABOUT_INTRO_3}</p>
            </div>
          </div>

          {/* Interactive workbench (all viewports). */}
          <MotionReveal delay={0.15} y={32} className="min-w-0">
            <TinkererWorkbench />
          </MotionReveal>
        </div>
      </section>
      <section className="border-y border-ink/10 bg-moss text-bone">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="grid gap-6 lg:grid-cols-[1.15fr_.85fr] lg:items-start">
              <div>
                <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-sand">
                  Where to next
                </div>
                <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] sm:text-6xl">
                  See the work{" "}
                  <span className="font-serif font-normal italic text-sand">
                    in practice.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-base leading-7 text-bone/75 lg:justify-self-end lg:pt-8">
                Now that you know how I think and tinker, dive into the
                shipped code, career milestones, or technical notes
                behind it.
              </p>
            </div>
          </MotionReveal>

          <div className="mt-12 border-t border-bone/20" />

          <MotionReveal>
            <ScrollRail
              label="Where to next"
              className="mt-10 md:mx-0 md:grid md:snap-none md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0"
            >
              <div className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink">
              <Link
                href="/projects"
                data-cursor="Explore"
                className="group flex h-full flex-col rounded-[1.5rem] border border-bone/15 bg-bone/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-bone/35 hover:bg-bone/10 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[.22em] text-bone/60">
                    01 · Selected Work
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/20 text-terracotta">
                    <CodeXml className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-10 font-display text-2xl font-bold leading-tight">
                  Explore shipped products
                </h3>
                <p className="mt-3 pb-8 text-sm leading-6 text-bone/70">
                  Inspect full-stack web apps, developer tools, and side
                  builds—with live demos and architecture choices.
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-bone/15 pt-5">
                  <span className="text-sm font-semibold">Browse projects</span>
                </div>
              </Link>
              </div>

              <div className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink">
              <Link
                href="/blog"
                data-cursor="Read"
                className="group flex h-full flex-col rounded-[1.5rem] border border-bone/15 bg-bone/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-bone/35 hover:bg-bone/10 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[.22em] text-bone/60">
                    02 · Writing
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold">
                    <NotebookPen className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-10 font-display text-2xl font-bold leading-tight">
                  Read build guides &amp; notes
                </h3>
                <p className="mt-3 pb-8 text-sm leading-6 text-bone/70">
                  Practical writeups on frontend architecture,
                  experimentation, AI developer tooling, and self-hosted
                  homelab setups.
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-bone/15 pt-5">
                  <span className="text-sm font-semibold">Open notes</span>
                </div>
              </Link>
              </div><div className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink">
              <Link
                href="/resume"
                data-cursor="Resume"
                className="group flex h-full flex-col rounded-[1.5rem] border border-bone/15 bg-bone/5 p-7 transition duration-300 hover:-translate-y-1 hover:border-bone/35 hover:bg-bone/10 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-[.22em] text-bone/60">
                    03 · Track Record
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-bone/10 text-sand">
                    <FileText className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-10 font-display text-2xl font-bold leading-tight">
                  Review career &amp; impact
                </h3>
                <p className="mt-3 pb-8 text-sm leading-6 text-bone/70">
                  See 9+ years of frontend architecture, conversion
                  experiments, AI SDLC workflows, and leadership across
                  Squarespace, QOMPLX, and Pepulab.
                </p>
                <div className="mt-auto flex items-center justify-between border-t border-bone/15 pt-5">
                  <span className="text-sm font-semibold">View resume</span>
                </div>
              </Link>
              </div>
            </ScrollRail>
          </MotionReveal>
        </div>
      </section>

    </>
  );
}
