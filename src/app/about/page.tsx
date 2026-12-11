import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  CodeXml,
  Database,
  FlaskConical,
  MonitorSmartphone,
  Server,
  Sparkles,
} from "lucide-react";
import { getAboutCards } from "@/lib/data/firestore";
import {
  ABOUT_INTRO,
  ABOUT_INTRO_2,
  ABOUT_INTRO_3,
  ABOUT_VALUES,
  CAPABILITIES,
  STACK_GROUPS,
  TECH_LOGO_SLUGS,
  simpleIconSrc,
} from "@/lib/content";
import { TinkerStrip } from "@/components/tinker-strip";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About | Sai Nikhil",
  description:
    "About Sai Nikhil, Senior Software Engineer at Squarespace. Architecture leadership, experimentation, and AI developer tooling.",
};

const STACK_ICONS = [MonitorSmartphone, Server, Database, FlaskConical];
const STACK_CARD_STYLES = [
  "border border-ink/10 bg-paper shadow-sm",
  "border border-ink/10 bg-gold/20",
  "border border-ink/10 bg-sage/20",
  "border border-ink/10 bg-cream",
];
const STACK_ICON_STYLES = [
  "bg-terracotta/15 text-terracotta",
  "bg-gold/25 text-clay",
  "bg-sage/30 text-moss",
  "bg-moss/10 text-moss",
];

export default async function AboutPage() {
  const aboutCards = await getAboutCards();
  const aboutCard = aboutCards[0];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-28 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:pb-24 lg:pt-36">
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
                      "min-h-12 gap-4 rounded-full bg-terracotta px-6 text-sm font-semibold text-paper hover:bg-clay",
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
        <div className="grid gap-16 lg:grid-cols-[.8fr_1.2fr]">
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
              {aboutCard ? (
                <div className="mt-10 rounded-[1.5rem] border border-ink/10 bg-paper p-6">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    {aboutCard.jobTitle}
                  </div>
                  <div className="mt-2 font-display text-xl font-bold text-ink">
                    {aboutCard.company}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {aboutCard.education}
                    <br />
                    {aboutCard.university}
                  </p>
                </div>
              ) : null}
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className="max-w-2xl text-lg leading-8 text-muted-foreground">
              <p>{ABOUT_INTRO}</p>
              <p className="mt-6">{ABOUT_INTRO_2}</p>
              <p className="mt-6">{ABOUT_INTRO_3}</p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Skill matrix (capabilities) ---------- */}
      <section className="border-y border-ink/10 bg-moss text-paper">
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
                  <div className="h-full rounded-[1.5rem] border border-paper/15 bg-paper/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-paper/35 hover:bg-paper/10 hover:shadow-xl">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-paper/10 text-sand">
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-display text-2xl font-bold">
                      {capability.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-paper/70">
                      {capability.copy}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Working stack ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Tools of the trade
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                My working{" "}
                <span className="font-script font-normal tracking-normal text-moss">
                  stack.
                </span>
              </h2>
            </div>
            <span className="hidden font-mono text-xs text-muted-foreground md:block">
              stack.json / current
            </span>
          </div>
        </MotionReveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {STACK_GROUPS.map((group, index) => {
            const Icon = STACK_ICONS[index % STACK_ICONS.length];
            return (
              <MotionReveal key={group.title} delay={index * 0.08}>
                <div
                  className={cn(
                    "h-full rounded-[1.5rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg",
                    STACK_CARD_STYLES[index % STACK_CARD_STYLES.length],
                  )}
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full",
                      STACK_ICON_STYLES[index % STACK_ICON_STYLES.length],
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  {/* Fixed title block height per breakpoint so every
                      card's list starts on the same baseline, however
                      many lines the title wraps to (1-3). */}
                  <h3 className="mt-8 font-display text-2xl font-bold text-ink md:min-h-[4rem] lg:min-h-[6rem]">
                    {group.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {group.items.map((item) => {
                      const slug = TECH_LOGO_SLUGS[item];
                      return (
                        <li
                          key={item}
                          className="group/item flex items-center gap-3 font-mono text-xs text-ink/80 transition duration-300 hover:translate-x-1 hover:text-ink"
                        >
                          <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center transition-transform duration-300 group-hover/item:scale-110">
                            {slug ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={simpleIconSrc(slug)}
                                alt=""
                                width={18}
                                height={18}
                                loading="lazy"
                                className="h-[18px] w-[18px]"
                              />
                            ) : (
                              <CodeXml className="size-4 text-terracotta" aria-hidden="true" />
                            )}
                          </span>
                          <span className="font-medium">{item}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </section>

      {/* ---------- More than output (values) ---------- */}
      <section className="border-y border-ink/10 bg-gold/10">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="mb-14">
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                What I bring
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                More than{" "}
                <span className="font-script font-normal tracking-normal text-moss">
                  output.
                </span>
              </h2>
            </div>
          </MotionReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_VALUES.map((value, index) => {
              const Icon = value.icon;
              return (
                <MotionReveal key={value.title} delay={index * 0.08}>
                  <div className="h-full rounded-[1.5rem] bg-paper p-7 transition hover:-translate-y-1 hover:shadow-lg">
                    <Icon
                      className={cn(
                        "size-8",
                        index === 0 && "text-terracotta",
                        index === 1 && "text-clay",
                        index === 2 && "text-moss",
                        index === 3 && "text-moss",
                      )}
                      aria-hidden="true"
                    />
                    <h3 className="mt-10 font-display text-2xl font-bold text-ink">
                      {value.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">{value.copy}</p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Off the clock: tinkering marquee (after More than output) ---------- */}
      <TinkerStrip />

      {/* ---------- CTA ---------- */}
      <section className="relative overflow-hidden bg-terracotta text-paper">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-paper/20" aria-hidden="true" />
        <div className="absolute -bottom-44 left-24 h-96 w-96 rounded-full border border-paper/10" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <MotionReveal>
            <div className="max-w-4xl">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-paper/70">
                Keep exploring
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.065em] sm:text-8xl">
                Curious about
                <br />
                the{" "}
                <span className="font-script font-normal tracking-normal text-sand">
                  details?
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-paper/75">
                Explore the work, read the notes, or follow the winding
                path of my experience.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/projects"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-3 rounded-full bg-paper px-6 text-sm font-semibold text-terracotta hover:bg-gold hover:text-paper",
                  })}
                >
                  Projects
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  href="/blog"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-paper/50 bg-transparent px-6 text-sm text-paper hover:border-paper hover:bg-paper/10 hover:text-paper",
                  })}
                >
                  Read my notes
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  href="/#contact"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-paper/60 bg-transparent px-6 text-sm text-paper hover:border-paper hover:bg-paper hover:text-terracotta",
                  })}
                >
                  Get in touch
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
