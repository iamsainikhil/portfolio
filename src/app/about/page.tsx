import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  CodeXml,
  Sparkles,
} from "lucide-react";
import {
  ABOUT_INTRO,
  ABOUT_INTRO_2,
  ABOUT_INTRO_3,
  CAPABILITIES,
} from "@/lib/content";
import { TinkerStrip } from "@/components/tinker-strip";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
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
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-12 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <MotionReveal y={16}>
              <HeroEyebrow icon={Sparkles}>About</HeroEyebrow>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.92] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7rem]">
                Engineer by{" "}
                <span className="relative inline-block font-script font-normal tracking-normal text-moss">
                  trade,
                  <Squiggle path="M4 14C52 4 128 4 214 11" />
                </span>
                <br />
                tinkerer at heart.
              </h1>
            </MotionReveal>

            <MotionReveal delay={0.2}>
              <p className="mt-10 max-w-xl text-lg leading-8 text-muted-foreground">
                Full-stack engineer focused on architecture,
                experimentation, and developer tooling. Eight years in,
                the work still feels like a craft: plan carefully,
                measure honestly, ship, learn, repeat.
              </p>
            </MotionReveal>

            <MotionReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#work"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-4 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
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
                      "min-h-12 gap-3 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  View resume
                  <ArrowUpRight className="size-4" />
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

      {/* ---------- Facts strip ---------- */}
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
                Architecture · Experimentation · AI
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage/25 text-moss">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Currently exploring
              </div>
              <div className="mt-1 font-semibold text-moss">
                AI developer tooling
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- The short version ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <div className="max-w-3xl">
          <MotionReveal>
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                The short version
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                A builder of{" "}
                <span className="font-script font-normal tracking-normal text-moss">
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
      </section>

      {/* ---------- Skill matrix (capabilities) ---------- */}
      <section className="border-y border-ink/10 bg-moss text-bone">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="mb-14">
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-sand">
                Skill matrix
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] sm:text-6xl">
                What I know{" "}
                <span className="font-script font-normal tracking-normal text-sand">
                  well.
                </span>
              </h2>
            </div>
          </MotionReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <MotionReveal key={capability.title} delay={index * 0.08}>
                  <div className="h-full rounded-[1.5rem] border border-bone/15 bg-bone/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-bone/35 hover:bg-bone/10 hover:shadow-xl">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bone/10 text-sand">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold">
                      {capability.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-bone/70">
                      {capability.copy}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Off the clock: tinkering marquee ---------- */}
      <TinkerStrip />

    </>
  );
}
