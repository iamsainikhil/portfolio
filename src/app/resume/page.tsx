import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bot,
  FileText,
  GraduationCap,
  Mail,
  Route,
  Trophy,
} from "lucide-react";
import { WindingTimeline } from "@/components/winding-timeline";
import { getAboutCards } from "@/lib/data/firestore";
import { getGithubStats } from "@/lib/github";
import { AWARDS, EXPERIENCE, RESUME_HERO } from "@/lib/content";
import { StackPanels } from "@/components/stack-panels";
import { SITE } from "@/lib/site";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
import { HeroWebGL } from "@/components/hero-webgl";
import { MotionReveal } from "@/components/motion-reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Resume | Sai Nikhil",
  description:
    "Resume of Sai Nikhil, Senior Software Engineer. Experience at Squarespace and QOMPLX, skills, education, and awards.",
};

export default async function ResumePage() {
  const [aboutCards, github] = await Promise.all([
    getAboutCards(),
    getGithubStats(),
  ]);
  // Verified outcomes from the role bullets, plus live GitHub counts
  // (daily-cached; snapshot fallback in lib/github.ts).
  const STATS = [
    {
      value: "9+",
      label: "Years shipping production software",
      className: "text-terracotta",
    },
    {
      value: "+12%",
      label: "Trial-to-subscription conversion lift",
      className: "text-moss",
    },
    {
      value: "40%",
      label: "Faster PR turnarounds with AI tooling",
      className: "text-clay",
    },
    {
      value: "14",
      label: "Engineers adopted my AI tooling",
      className: "text-terracotta",
    },
    {
      value: github.repos.toLocaleString("en-US"),
      label: "Products built on GitHub",
      className: "text-moss",
    },
    {
      value: github.stars.toLocaleString("en-US"),
      label: "GitHub stars earned",
      className: "text-clay",
    },
  ];
  const aboutCard = aboutCards[0];
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL || "";
  const cvHref = resumeUrl || "#resume-download";

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-20 h-80 w-80 rounded-full bg-sage/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-12 lg:grid-cols-[1fr_.8fr] lg:px-10 lg:pb-32 lg:pt-20">
          <div className="relative z-10">
            <MotionReveal y={16}>
              <HeroEyebrow icon={Route}>{RESUME_HERO.eyebrow}</HeroEyebrow>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.9] tracking-[-.07em] text-ink sm:text-7xl lg:text-[7.8rem]">
                {RESUME_HERO.titleTop}
                <br />
                <span className="relative inline-block font-display text-moss">
                  {RESUME_HERO.titleAccent}
                  <Squiggle />
                </span>
                <br />
                {RESUME_HERO.titleBottom}
              </h1>
            </MotionReveal>
            <MotionReveal delay={0.2}>
              <p className="mt-10 max-w-xl text-lg leading-8 text-muted-foreground">
                {RESUME_HERO.subcopy}
              </p>
            </MotionReveal>
            <MotionReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href={cvHref}
                  {...(resumeUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
                  })}
                >
                  Download Resume
                  <FileText className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/#contact"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  Contact me
                  <Mail className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.25} y={32}>
            <HeroVisual
              size="about"
              centerTop="my"
              centerScript="journey"
              badgeText={
                <>
                  9+ years ·
                  <br />
                  shipped
                </>
              }
              noteScript="craft"
              noteText="built to last."
            >
              <HeroWebGL />
            </HeroVisual>
          </MotionReveal>
        </div>
      </section>
      <section className="border-b border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-ink/10 sm:grid-cols-3 lg:grid-cols-6 lg:px-10">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "px-6 py-8",
                index >= 2 && "border-t border-ink/10 sm:border-t-0",
                index >= 3 && "sm:border-t sm:border-ink/10 lg:border-t-0",
              )}
            >
              <div className={cn("font-display text-3xl font-bold", stat.className)}>
                {stat.value}
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="experience" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Experience
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] text-ink sm:text-6xl">
                The work
                <br />
                <span className="font-display text-moss">
                  behind the lines.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-muted-foreground">
              Roles, architectural ownership, and measurable outcomes
              across product teams.
            </p>
          </div>
        </MotionReveal>

        <WindingTimeline items={EXPERIENCE} variant="resume" />
      </section>
      <section id="skills" className="border-y border-ink/10 bg-moss text-bone">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-sand">
                  Skills &amp; tools
                </div>
                <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] sm:text-6xl">
                  Tools are
                  <br />
                  <span className="font-display text-sand">
                    seeds.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-lg leading-8 text-bone/70">
                I choose tools based on the problem, engineering rigor
                across architecture, experimentation, and observability,
                with the judgment to keep systems simple, measurable, and
                fast.
              </p>
            </div>
          </MotionReveal>

          <StackPanels />
        </div>
      </section>
      <section id="education" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14">
            <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
              Education
            </div>
            <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] text-ink sm:text-6xl">
              Where the
              <br />
              <span className="font-display text-moss">
                roots began.
              </span>
            </h2>
          </div>
        </MotionReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          <MotionReveal>
            <article className="h-full rounded-[1.75rem] border border-ink/10 bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                <GraduationCap className="size-6" aria-hidden="true" />
              </div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Master’s Degree
              </div>
              <h3 className="mt-3 min-h-[6rem] font-display text-2xl font-bold text-ink">
                {aboutCard?.university || "Computer Science"}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {aboutCard?.education ||
                  "Formal foundations in computation, software engineering, systems thinking, and problem-solving."}
              </p>
            </article>
          </MotionReveal>

          <MotionReveal delay={0.04}>
            <article className="h-full rounded-[1.75rem] border border-ink/10 bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-moss/10 text-moss">
                <GraduationCap className="size-6" aria-hidden="true" />
              </div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Bachelor’s Degree
              </div>
              <h3 className="mt-3 min-h-[6rem] font-display text-2xl font-bold text-ink">
                Jawaharlal Nehru Technological University
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Bachelor of Technology (B.Tech.), Electronics and
                Communications Engineering
              </p>
            </article>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <article className="h-full rounded-[1.75rem] border border-ink/10 bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-clay">
                <BadgeCheck className="size-6" aria-hidden="true" />
              </div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Self-Directed · Ongoing
              </div>
              <h3 className="mt-3 min-h-[6rem] font-display text-2xl font-bold text-ink">
                Continuous learning
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Systems design, experimentation statistics, local LLMs,
                and self-hosted infrastructure.
              </p>
            </article>
          </MotionReveal>
        </div>
      </section>
      <section id="achievements" className="border-y border-ink/10 bg-gold/10">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                  Recognition &amp; Highlights
                </div>
                <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] text-ink sm:text-6xl">
                  Milestones
                  <br />
                  <span className="font-display text-moss">
                    worth noting.
                  </span>
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm text-terracotta transition hover:text-clay"
              >
                See projects
              </Link>
            </div>
          </MotionReveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MotionReveal>
              <article className="h-full rounded-[1.75rem] border border-ink/10 bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-terracotta">01</span>
                  <Award className="size-6 text-clay" aria-hidden="true" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                  {AWARDS[0].meta}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                  {AWARDS[0].title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {AWARDS[0].copy}
                </p>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <article className="h-full rounded-[1.75rem] border border-ink/10 bg-paper p-7 text-ink shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-clay">02</span>
                  <Trophy className="size-6 text-gold" aria-hidden="true" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                  {AWARDS[1].meta}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  {AWARDS[1].title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {AWARDS[1].copy}
                </p>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.16}>
              <article className="h-full rounded-[1.75rem] border border-ink/10 bg-paper p-7 text-ink shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-terracotta">03</span>
                  <Bot className="size-6 text-terracotta" aria-hidden="true" />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                  {AWARDS[2].meta}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  {AWARDS[2].title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {AWARDS[2].copy}
                </p>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.24}>
              <article className="h-full rounded-[1.75rem] border border-ink/10 bg-paper p-7 text-ink shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-clay">04</span>
                  <GraduationCap
                    className="size-6 text-moss"
                    aria-hidden="true"
                  />
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-terracotta">
                  {AWARDS[3].meta}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  {AWARDS[3].title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {AWARDS[3].copy}
                </p>
                <a
                  href="https://scholar.google.com/citations?user=2XPiJxgAAAAJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition hover:text-clay"
                >
                  View on Google Scholar
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </article>
            </MotionReveal>
          </div>
        </div>
      </section>
      <section id="resume-download" className="relative overflow-hidden bg-terracotta text-bone">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-bone/20" aria-hidden="true" />
        <div className="absolute -bottom-44 left-20 h-96 w-96 rounded-full border border-bone/10" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="max-w-3xl">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-bone/70">
                Next Steps
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.07em] sm:text-8xl">
                Ready to build
                <br />
                <span className="font-display text-sand">
                  together?
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-bone/75">
                If you’re hiring for Senior or Staff frontend and
                full-stack roles (or want to talk architecture,
                experimentation, and AI developer workflows), I’d love to
                connect.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#contact"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-2 rounded-full bg-paper px-6 text-sm font-semibold text-terracotta hover:bg-gold hover:text-bone dark:hover:text-[#140c0a]",
                  })}
                >
                  Contact me
                  <Mail className="size-4" aria-hidden="true" />
                </Link>
                <a
                  href={resumeUrl || `mailto:${SITE.email}?subject=Resume%20request`}
                  {...(resumeUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-2 rounded-full border-bone/40 bg-transparent px-6 text-sm text-bone hover:border-bone hover:bg-bone/10 hover:text-bone",
                  })}
                >
                  Download Resume
                  <FileText className="size-4" aria-hidden="true" />
                </a>
              </div>
              {!resumeUrl ? (
                <p className="mt-5 text-sm text-bone/70">
                  PDF link activates with the `NEXT_PUBLIC_RESUME_URL`
                  env var, email works meanwhile.
                </p>
              ) : null}
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
