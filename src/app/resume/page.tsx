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
import { ContactSection } from "@/components/contact-section";
import { MotionReveal } from "@/components/motion-reveal";
import { ScrollRail } from "@/components/scroll-rail";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Resume | Sai Nikhil",
  description:
    "Resume of Sai Nikhil, Senior Software Engineer. Experience at Squarespace and QOMPLX, skills, education, and awards.",
};

// Presentation config for the Recognition & Highlights list, matched
// to AWARDS by index.
const AWARD_ICONS = [Award, Trophy, Bot, GraduationCap] as const;
const AWARD_ICON_STYLES = [
  { chip: "bg-clay/10", icon: "text-clay" },
  { chip: "bg-gold/15", icon: "text-clay" },
  { chip: "bg-terracotta/10", icon: "text-terracotta" },
  { chip: "bg-moss/10", icon: "text-moss" },
] as const;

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
  const cvHref = resumeUrl || `mailto:${SITE.email}?subject=Resume%20request`;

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

        <MotionReveal>
          <ScrollRail
            label="Education"
            className="md:mx-0 md:grid md:snap-none md:grid-cols-1 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
          >
            <div className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink">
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
            </div>

            <div className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink">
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
            </div>

            <div className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink">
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
            </div>
          </ScrollRail>
        </MotionReveal>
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

          <MotionReveal>
            <ScrollRail
              label="Recognition and highlights"
              className="md:mx-0 md:grid md:snap-none md:grid-cols-1 md:gap-0 md:overflow-visible md:px-0 md:pb-0 md:border-t md:border-ink/15"
            >
              {AWARDS.map((award, index) => {
                const Icon = AWARD_ICONS[index % AWARD_ICONS.length];
                const iconStyle =
                  AWARD_ICON_STYLES[index % AWARD_ICON_STYLES.length];
                return (
                  <div
                    key={award.title}
                    className="w-[85%] shrink-0 snap-start sm:w-[65%] md:w-auto md:shrink"
                  >
                  <article className="grid h-full items-start gap-5 rounded-[1.75rem] border border-ink/10 bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl md:rounded-none md:border-x-0 md:border-t-0 md:border-ink/15 md:bg-transparent md:px-0 md:py-10 md:shadow-none md:transition-none md:grid-cols-[1.1fr_1.15fr] md:gap-10 md:hover:translate-y-0 md:hover:shadow-none">
                    <div className="flex flex-col gap-5 md:flex-row md:items-start md:gap-4">
                      <span
                        className={cn(
                          "flex h-12 w-12 shrink-0 items-center justify-center rounded-full",
                          iconStyle.chip,
                        )}
                      >
                        <Icon
                          className={cn("size-6", iconStyle.icon)}
                          aria-hidden="true"
                        />
                      </span>
                      <div>
                        <h3 className="min-h-[4rem] font-display text-2xl font-bold leading-tight text-ink md:min-h-0">
                          {award.title}
                        </h3>
                        <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-terracotta">
                          {award.meta}
                        </div>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm leading-7 text-muted-foreground">
                        {award.copy}
                      </p>
                      {award.link ? (
                        <a
                          href={award.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta transition hover:text-clay"
                        >
                          {award.link.label}
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </article>
                  </div>
                );
              })}
            </ScrollRail>
          </MotionReveal>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
