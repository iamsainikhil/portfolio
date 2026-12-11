import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Download,
  Earth,
  GraduationCap,
  Heart,
  Layers,
  PenTool,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import {
  getAbout,
  getAboutCards,
  getAchievements,
  getProjects,
  getSkills,
} from "@/lib/data/firestore";
import { getArticles } from "@/lib/prismic/queries";
import { toArchiveAssetUrl, skillLabelFromUrl } from "@/lib/assets";
import { SITE } from "@/lib/site";
import { HeroVisual } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Resume — Sai Nikhil",
  description:
    "Resume of Sai Nikhil — software engineer and designer. Experience, tools, education, and selected achievements.",
};

const DOT_CLASSES = ["border-gold", "border-sage", "border-terracotta"];

export default async function ResumePage() {
  const [about, aboutCards, skills, achievements, projects, articles] =
    await Promise.all([
      getAbout(),
      getAboutCards(),
      getSkills(),
      getAchievements(),
      getProjects(),
      getArticles(100),
    ]);

  const aboutCard = aboutCards[0];
  const year = new Date().getFullYear();
  const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL || "";
  const cvHref = resumeUrl || "#resume-download";
  const location =
    [aboutCard?.city, aboutCard?.state].filter(Boolean).join(", ") ||
    "India / everywhere";
  const specialityTags =
    skills?.specialities?.slice(0, 3).map((s) => s.title) ?? [];

  const skillChips = Array.from(
    new Set(
      [
        skills?.frontEnd,
        skills?.backEnd,
        skills?.webDesign,
        skills?.uiDesign,
      ].flatMap((category) =>
        (category?.images ?? []).map((image) => skillLabelFromUrl(image)),
      ),
    ),
  )
    .filter(Boolean)
    .slice(0, 8);

  const stats = [
    { value: String(projects.length), label: "Things shipped", className: "text-terracotta" },
    { value: String(articles.length), label: "Notes published", className: "text-moss" },
    { value: String(achievements.length), label: "Achievements", className: "text-clay" },
    { value: "∞", label: "Curiosity level", className: "text-terracotta" },
  ];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden border-b border-ink/10">
        <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-0 left-20 h-80 w-80 rounded-full bg-sage/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1fr_.8fr] lg:px-10 lg:py-32">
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
                I’m Sai Nikhil — a software engineer and designer blending
                creative thinking with clean code to build elegant,
                human-centered digital systems.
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
                <a
                  href={`mailto:${SITE.email}`}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  Work together
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.25} y={32}>
            <HeroVisual
              size="about"
              centerTop={`cv / ${year}`}
              centerScript="hello"
              badgeText={
                <>
                  curious
                  <br />
                  by nature
                </>
              }
              noteScript="keep"
              noteText="growing gently."
            />
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Stats (computed from live data) ---------- */}
      <section className="border-b border-ink/10 bg-paper">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-ink/10 sm:grid-cols-4 lg:px-10">
          {stats.map((stat, index) => (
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

      {/* ---------- Experience (real role + work + recognition) ---------- */}
      <section id="experience" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 lg:px-10">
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
              A career shaped by systems thinking, visual curiosity, and a
              steady instinct to make complex things feel more human.
            </p>
          </div>
        </MotionReveal>

        <div className="relative">
          <svg
            aria-hidden="true"
            className="absolute left-[23px] top-8 hidden h-[calc(100%-64px)] w-28 md:block"
            viewBox="0 0 96 700"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              d="M26 0C75 75 16 131 55 196C88 252 16 309 47 370C79 431 15 496 51 700"
              stroke="#91A889"
              strokeWidth="3"
              strokeLinecap="round"
              className="line-draw"
            />
          </svg>

          <div className="relative space-y-6 md:space-y-0">
            <MotionReveal>
              <article className="grid gap-5 md:grid-cols-[170px_1fr] md:items-start md:pl-40">
                <div className="pt-2 font-mono text-xs text-terracotta">Now</div>
                <div className="relative rounded-[1.75rem] bg-moss p-8 text-paper shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[132px] top-9 hidden h-5 w-5 rounded-full border-4 bg-cream md:block",
                      DOT_CLASSES[0],
                    )}
                  />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#efd9a7]">
                        {aboutCard?.company || "Software engineer"}
                      </div>
                      <h3 className="font-display text-3xl font-bold">
                        {aboutCard?.jobTitle || "Software Engineer & Designer"}
                      </h3>
                    </div>
                    <Sparkles className="size-6 text-[#efd9a7]" aria-hidden="true" />
                  </div>
                  <p className="mt-5 max-w-3xl leading-7 text-paper/70">
                    {about?.job ||
                      "Building intelligent products, creative interfaces, and thoughtful digital systems for teams working on ambitious ideas."}
                  </p>
                  {specialityTags.length ? (
                    <div className="mt-6 flex flex-wrap gap-2 text-xs text-paper/75">
                      {specialityTags.map((tag) => (
                        <span key={tag} className="rounded-full border border-paper/20 px-3 py-1.5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <article className="grid gap-5 pt-6 md:grid-cols-[170px_1fr] md:items-start md:pl-40 md:pt-16">
                <div className="pt-2 font-mono text-xs text-muted-foreground">Selected work</div>
                <div className="relative rounded-[1.75rem] border border-ink/10 bg-paper p-8 transition hover:-translate-y-1 hover:border-sage hover:shadow-lg">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[132px] top-9 hidden h-5 w-5 rounded-full border-4 bg-cream md:block",
                      DOT_CLASSES[1],
                    )}
                  />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {projects.length} projects shipped
                      </div>
                      <h3 className="font-display text-3xl font-bold text-ink">
                        Products &amp; experiments
                      </h3>
                    </div>
                    <Layers className="size-6 text-moss" aria-hidden="true" />
                  </div>
                  <p className="mt-5 max-w-3xl leading-7 text-muted-foreground">
                    {projects[0]?.shortInfo ||
                      "Designed and shipped reliable web applications across frontend architecture, backend services, APIs, and developer experience."}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs text-moss">
                    {projects.slice(0, 3).map((project) => (
                      <span key={project.id ?? project.title} className="rounded-full border border-moss/20 px-3 py-1.5">
                        {project.title}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/projects"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-terracotta transition hover:text-clay"
                  >
                    See selected work
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <article className="grid gap-5 pt-6 md:grid-cols-[170px_1fr] md:items-start md:pl-40 md:pt-16">
                <div className="pt-2 font-mono text-xs text-muted-foreground">Recognition</div>
                <div className="relative rounded-[1.75rem] border border-ink/10 bg-cream p-8 transition hover:-translate-y-1 hover:border-terracotta hover:shadow-lg">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[132px] top-9 hidden h-5 w-5 rounded-full border-4 bg-cream md:block",
                      DOT_CLASSES[2],
                    )}
                  />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {achievements.length} selected milestones
                      </div>
                      <h3 className="font-display text-3xl font-bold text-ink">
                        Achievements &amp; certificates
                      </h3>
                    </div>
                    <PenTool className="size-6 text-terracotta" aria-hidden="true" />
                  </div>
                  <p className="mt-5 max-w-3xl leading-7 text-muted-foreground">
                    {achievements[0]
                      ? `${achievements[0].title} — ${achievements[0].caption}.`
                      : "Created visual identities, responsive interfaces, and product experiences for organizations solving meaningful problems."}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 text-xs text-terracotta">
                    {achievements.slice(0, 3).map((achievement) => (
                      <span
                        key={achievement.id ?? achievement.title}
                        className="rounded-full border border-terracotta/20 px-3 py-1.5"
                      >
                        {achievement.title}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ---------- Tools are seeds ---------- */}
      <section id="skills" className="scroll-mt-28 border-y border-ink/10 bg-moss text-paper">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
          <MotionReveal>
            <div>
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-[#efd9a7]">
                02 · Skill garden
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] sm:text-6xl">
                Tools are
                <br />
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  seeds.
                </span>
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-8 text-paper/70">
                I choose tools based on the question at hand — combining
                engineering rigor with a designer’s instinct for clarity,
                rhythm, and feeling.
              </p>
              <div className="float mt-10 flex h-32 w-32 items-center justify-center rounded-[45%_55%_60%_40%] bg-gold text-center text-sm font-semibold text-paper">
                always
                <br />
                learning
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.12}>
            <div className="space-y-8">
              {(skills?.specialities ?? []).map((speciality, index) => (
                <div key={speciality.title}>
                  <div className="mb-3 flex items-center justify-between gap-4 text-sm">
                    <span className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={toArchiveAssetUrl(speciality.image)}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                        className="h-5 w-5 object-contain"
                      />
                      {speciality.title}
                    </span>
                    <span className="font-mono text-xs text-[#efd9a7]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-paper/10 p-1">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        index % 3 === 0 && "bg-gold",
                        index % 3 === 1 && "bg-terracotta",
                        index % 3 === 2 && "bg-sage",
                      )}
                    />
                  </div>
                </div>
              ))}

              {skills?.caption ? (
                <p className="text-sm leading-6 text-paper/60">{skills.caption}</p>
              ) : null}

              {skillChips.length ? (
                <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
                  {skillChips.map((chip) => (
                    <div
                      key={chip}
                      className="rounded-2xl border border-paper/15 bg-paper/5 p-4 text-center text-xs text-paper/70"
                    >
                      {chip}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Roots / education ---------- */}
      <section id="education" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 lg:px-10">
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
              <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                {aboutCard?.university || "Computer Science"}
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {aboutCard?.education ||
                  "Formal foundations in computation, software engineering, systems thinking, and problem-solving."}
              </p>
            </article>
          </MotionReveal>

          <MotionReveal delay={0.08}>
            <article className="h-full rounded-[1.75rem] border border-ink/10 bg-cream p-7 transition hover:-translate-y-1 hover:border-gold hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-clay">
                <BadgeCheck className="size-6" aria-hidden="true" />
              </div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Practice
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                Continuous learning
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Staying close to emerging AI, creative technology,
                interaction design, and the open web.
              </p>
            </article>
          </MotionReveal>

          <MotionReveal delay={0.16}>
            <article className="h-full rounded-[1.75rem] bg-sage/20 p-7 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-moss/10 text-moss">
                <Earth className="size-6" aria-hidden="true" />
              </div>
              <div className="mt-8 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Perspective
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-ink">
                {location} / everywhere
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                Collaborating across cultures, disciplines, and time zones
                to make useful things for real people.
              </p>
            </article>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Selected signals ---------- */}
      <section id="achievements" className="scroll-mt-28 border-y border-ink/10 bg-gold/10">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                  04 · Selected signals
                </div>
                <h2 className="font-display text-5xl font-bold leading-none tracking-[-.06em] text-ink sm:text-6xl">
                  A few things
                  <br />
                  <span className="font-script font-normal tracking-normal text-moss">
                    worth noting.
                  </span>
                </h2>
              </div>
              <Link
                href="/#work"
                className="inline-flex items-center gap-2 text-sm text-terracotta transition hover:text-clay"
              >
                See selected work
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </MotionReveal>

          <div className="grid gap-6 md:grid-cols-3">
            <MotionReveal>
              <article className="h-full rounded-[1.75rem] bg-paper p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-terracotta">01</span>
                  <Rocket className="size-6 text-clay" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  Products shipped
                </h3>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {projects.length
                    ? `${projects.length} projects and experiments — from developer tools to creative utilities, turned from early concepts into dependable products people can use, understand, and return to.`
                    : "Turning early concepts into dependable products people can use, understand, and return to."}
                </p>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <article className="h-full rounded-[1.75rem] bg-moss p-7 text-paper shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-[#efd9a7]">02</span>
                  <Users className="size-6 text-[#efd9a7]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold">Teams supported</h3>
                <p className="mt-4 text-sm leading-6 text-paper/70">
                  Helping designers, engineers, and founders find a shared
                  language for difficult problems.
                </p>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.16}>
              <article className="h-full rounded-[1.75rem] bg-terracotta p-7 text-paper shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-paper/80">03</span>
                  <Heart className="size-6 text-[#efd9a7]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold">Human-centered</h3>
                <p className="mt-4 text-sm leading-6 text-paper/75">
                  Keeping technology warm, accessible, and grounded in the
                  people it is meant to serve.
                </p>
              </article>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ---------- Download CTA ---------- */}
      <section id="resume-download" className="relative scroll-mt-28 overflow-hidden bg-terracotta text-paper">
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
                  Download Sai Nikhil CV
                  <Download className="size-4" />
                </a>
                <a
                  href={`mailto:${SITE.email}`}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-paper/40 bg-transparent px-6 text-sm text-paper hover:border-paper hover:bg-paper/10 hover:text-paper",
                  })}
                >
                  {SITE.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
              {!resumeUrl ? (
                <p className="mt-5 text-sm text-paper/70">
                  CV file link activates with the `NEXT_PUBLIC_RESUME_URL`
                  env var — email works meanwhile.
                </p>
              ) : null}
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
