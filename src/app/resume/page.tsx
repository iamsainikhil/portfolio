import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bot,
  Download,
  GraduationCap,
  Trophy,
} from "lucide-react";
import { WindingTimeline } from "@/components/winding-timeline";
import { getAboutCards } from "@/lib/data/firestore";
import { AWARDS, EXPERIENCE, SKILL_GROUPS, TECH_LOGO_SLUGS } from "@/lib/content";
import { SITE } from "@/lib/site";
import { HeroVisual } from "@/components/decorations";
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

const STATS = [
  { value: "8+", label: "Years of experience", className: "text-terracotta" },
  { value: "+12%", label: "Trial-to-subscription lift", className: "text-moss" },
  { value: "~40%", label: "Faster PR turnaround", className: "text-clay" },
  { value: "63", label: "AI commands shipped", className: "text-terracotta" },
];

export default async function ResumePage() {
  const aboutCards = await getAboutCards();
  const aboutCard = aboutCards[0];
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL || "";
  const cvHref = resumeUrl || "#resume-download";

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-20 h-80 w-80 rounded-full bg-sage/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 pb-24 pt-28 lg:grid-cols-[1fr_.8fr] lg:px-10 lg:pb-32 lg:pt-36">
          <div className="relative z-10">
            <MotionReveal y={16}>
              <div className="mb-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
                04 · The path so far
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.9] tracking-[-.07em] text-ink sm:text-7xl lg:text-[7.8rem]">
                A living
                <br />
                <span className="font-script font-normal tracking-normal text-moss">
                  record
                </span>
                <br />
                of the work.
              </h1>
            </MotionReveal>
            <MotionReveal delay={0.2}>
              <p className="mt-10 max-w-xl text-lg leading-8 text-muted-foreground">
                Eight years building high-performance, full-stack web
                applications. Architecture leadership and experimentation
                that turn into measurable growth, from startup scale to
                enterprise scale.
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
                      "min-h-12 gap-4 rounded-full bg-terracotta px-6 text-sm font-semibold text-paper hover:bg-clay",
                  })}
                >
                  Download CV
                  <Download className="size-4" />
                </a>
                <Link
                  href="/#contact"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  Work together
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.25} y={32}>
            <HeroVisual
              size="about"
              centerTop="career path"
              centerScript="journey"
              badgeText={
                <>
                  data over
                  <br />
                  opinions
                </>
              }
              noteScript="keep"
              noteText="growing gently."
            >
              <HeroWebGL />
            </HeroVisual>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Stats (from the resume) ---------- */}
      <section className="border-b border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-ink/10 sm:grid-cols-4 lg:px-10">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "px-6 py-8",
                index >= 2 && "border-t border-ink/10 sm:border-t-0",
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

      {/* ---------- Experience ---------- */}
      <section id="experience" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                01 · Experience
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] text-ink sm:text-6xl">
                The work
                <br />
                <span className="font-script font-normal tracking-normal text-moss">
                  between lines.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-muted-foreground">
              From building a web application for an early-stage,
              two-person startup to shipping at enterprise scale for
              Squarespace, here is the path so far.
            </p>
          </div>
        </MotionReveal>

        <WindingTimeline items={EXPERIENCE} variant="resume" />
      </section>

      {/* ---------- Tools are seeds (skills taxonomy) ---------- */}
      <section id="skills" className="border-y border-ink/10 bg-moss text-paper">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
          <MotionReveal>
            <div>
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-[#efd9a7]">
                02 · Skills &amp; tools
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] sm:text-6xl">
                Tools are
                <br />
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  seeds.
                </span>
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-8 text-paper/70">
                I choose tools based on the problem, engineering rigor
                across architecture, experimentation, and observability,
                with the judgment to keep systems simple, measurable, and
                fast.
              </p>
              <div className="float mt-10 flex h-32 w-32 items-center justify-center rounded-[45%_55%_60%_40%] bg-gold text-center text-sm font-semibold text-paper">
                always
                <br />
                learning
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className="space-y-7">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label}>
                  <div className="mb-3 font-mono text-[11px] uppercase tracking-[.18em] text-[#efd9a7]">
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const slug = TECH_LOGO_SLUGS[item];
                      return (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-paper/5 px-3 py-1.5 text-xs text-paper/80"
                        >
                          {slug ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={`https://cdn.simpleicons.org/${slug}`}
                              alt=""
                              width={14}
                              height={14}
                              loading="lazy"
                              className="h-3.5 w-3.5"
                            />
                          ) : null}
                          {item}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Roots / education ---------- */}
      <section id="education" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14">
            <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
              03 · Foundations
            </div>
            <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] text-ink sm:text-6xl">
              Where the
              <br />
              <span className="font-script font-normal tracking-normal text-moss">
                roots began.
              </span>
            </h2>
          </div>
        </MotionReveal>

        <div className="grid gap-6 lg:grid-cols-3">
          <MotionReveal>
            <article className="h-full rounded-[1.75rem] bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta/10 text-terracotta">
                <GraduationCap className="size-6" aria-hidden="true" />
              </div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Education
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
                Education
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
                Practice
              </div>
              <h3 className="mt-3 min-h-[6rem] font-display text-2xl font-bold text-ink">
                Continuous learning
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Mentoring junior engineers, interviewing candidates, and
                staying close to emerging AI, experimentation, and the open
                web.
              </p>
            </article>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Awards & notable signals ---------- */}
      <section id="achievements" className="border-y border-ink/10 bg-gold/10">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                  04 · Awards &amp; honors
                </div>
                <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] text-ink sm:text-6xl">
                  A few milestones
                  <br />
                  <span className="font-script font-normal tracking-normal text-moss">
                    worth noting.
                  </span>
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm text-terracotta transition hover:text-clay"
              >
                See projects
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </MotionReveal>

          <div className="grid gap-6 md:grid-cols-3">
            <MotionReveal>
              <article className="h-full rounded-[1.75rem] bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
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
                  <Trophy className="size-6 text-[#8c6a2f]" aria-hidden="true" />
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
                  Squarespace · AI tooling
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold">
                  Adopted by 14 engineers
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  63 custom commands, 26 agent skills, and 5 MCP
                  integrations across 3 teams, median PR turnaround down
                  by roughly 40%.
                </p>
              </article>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ---------- Download CTA ---------- */}
      <section id="resume-download" className="relative overflow-hidden bg-terracotta text-paper">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-paper/20" aria-hidden="true" />
        <div className="absolute -bottom-44 left-20 h-96 w-96 rounded-full border border-paper/10" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="max-w-3xl">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-paper/70">
                05 · Take the next step
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.07em] sm:text-8xl">
                Let’s make
                <br />
                something{" "}
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  useful.
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-paper/75">
                Download a concise version of my experience, or send me a
                note if you have an idea worth growing.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={resumeUrl || `mailto:${SITE.email}?subject=Resume%20request`}
                  {...(resumeUrl
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-4 rounded-full bg-paper px-6 text-sm font-semibold text-terracotta hover:bg-gold hover:text-paper",
                  })}
                >
                  Download CV
                  <Download className="size-4" />
                </a>
                <Link
                  href="/#contact"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-paper/40 bg-transparent px-6 text-sm text-paper hover:border-paper hover:bg-paper/10 hover:text-paper",
                  })}
                >
                  Send a note
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
              {!resumeUrl ? (
                <p className="mt-5 text-sm text-paper/70">
                  CV file link activates with the `NEXT_PUBLIC_RESUME_URL`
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
