import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Download,
} from "lucide-react";
import {
  getAbout,
  getAboutCards,
  getAchievements,
  getProjects,
  getSkills,
} from "@/lib/data/firestore";
import { getArticles } from "@/lib/prismic/queries";
import { isFirebaseConfigured, missingFirebaseEnv } from "@/lib/firebase/client";
import { HERO, HOME_VALUES } from "@/lib/content";
import { SITE } from "@/lib/site";
import { ArticleCard } from "@/components/article-card";
import { ContactForm } from "@/components/contact-form";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroVisual, Squiggle } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
import { WorkCard } from "@/components/work-card";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const revalidate = 60;

const DOT_CLASSES = ["border-gold", "border-sage", "border-terracotta", "border-moss"];

export default async function Home() {
  const [about, aboutCards, achievements, projects, skills, articles] =
    await Promise.all([
      getAbout(),
      getAboutCards(),
      getAchievements(),
      getProjects(),
      getSkills(),
      getArticles(3),
    ]);

  const aboutCard = aboutCards[0];
  const location =
    [aboutCard?.city, aboutCard?.state].filter(Boolean).join(", ") ||
    HERO.eyebrowFallbackLocation;
  const specialityTags = skills?.specialities?.slice(0, 3).map((s) => s.title) ?? [];

  interface TimelineItem {
    meta: string;
    title: string;
    copy: string;
    href?: string;
    current?: boolean;
    tags?: string[];
  }

  const timeline: TimelineItem[] = [];
  if (aboutCard?.jobTitle) {
    timeline.push({
      meta: "Now",
      title: [aboutCard.jobTitle, aboutCard.company].filter(Boolean).join(" · "),
      copy:
        about?.job ||
        `${aboutCard.jobTitle}${aboutCard.company ? ` at ${aboutCard.company}` : ""}.`,
      current: true,
      tags: specialityTags,
    });
  }
  for (const achievement of achievements) {
    const year = achievement.dateAdded
      ? new Date(achievement.dateAdded).getFullYear()
      : null;
    timeline.push({
      meta:
        year && !Number.isNaN(year)
          ? String(year)
          : achievement.certificate
            ? "Certificate"
            : "Milestone",
      title: achievement.title,
      copy: achievement.caption,
      href: achievement.url || undefined,
    });
  }

  const resumeHref = process.env.NEXT_PUBLIC_RESUME_URL || "/resume";

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section
        id="home"
        className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:py-24"
      >
        <div className="relative z-10">
          <MotionReveal y={16}>
            <div className="mb-8 flex items-center gap-3 text-sm text-moss">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage/20">
                <span className="h-2 w-2 rounded-full bg-moss" />
              </span>
              Software engineer &amp; designer · {location} / everywhere
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.94] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7.2rem]">
              I build intelligent,{" "}
              <span className="relative inline-block text-terracotta">
                expressive
                <Squiggle />
              </span>
              <br />
              <span className="font-script font-normal tracking-normal text-moss">
                digital systems.
              </span>
            </h1>
          </MotionReveal>

          <MotionReveal delay={0.2}>
            <p className="mt-10 max-w-xl text-lg leading-8 text-muted-foreground">
              {HERO.subcopy}
            </p>
          </MotionReveal>

          <MotionReveal delay={0.3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/#work"
                className={buttonVariants({
                  className:
                    "min-h-12 gap-5 rounded-full bg-terracotta px-6 text-sm font-semibold text-paper hover:bg-clay",
                })}
              >
                Explore my work
                <ArrowDownRight className="size-4" />
              </Link>
              <Link
                href="/about"
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "min-h-12 gap-3 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                })}
              >
                A little about me
              </Link>
            </div>
          </MotionReveal>

          {!isFirebaseConfigured ? (
            <p className="mt-8 max-w-xl rounded-2xl border border-dashed border-ink/20 bg-paper p-4 text-sm text-muted-foreground">
              Live data is not wired up in this environment (missing:{" "}
              {missingFirebaseEnv.join(", ")}). Copy `.env.example` to
              `.env.local` and fill in the Firebase values.
            </p>
          ) : null}
        </div>

        <MotionReveal delay={0.25} y={32}>
          <HeroVisual
            centerTop="hello"
            centerScript="there"
            badgeText={
              <>
                curious
                <br />
                by nature
              </>
            }
            noteScript="stay"
            noteText="soft, stay strange."
          >
            <HeroWebGL />
          </HeroVisual>
        </MotionReveal>
      </section>

      {/* ---------- Currently exploring strip ---------- */}
      <section className="border-y border-ink/10 bg-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-7 text-center sm:flex-row sm:text-left lg:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[.22em] text-muted-foreground">
            Currently exploring
          </p>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-moss">
            {HERO.exploring.map((item) => (
              <li key={item.label} className="flex items-center gap-2">
                <span className={cn("h-2 w-2 rounded-full", item.dotClass)} />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Selected work ---------- */}
      <section id="work" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                01 · Selected work
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl lg:text-7xl">
                Things I’ve
                <br />
                <span className="font-script font-normal tracking-normal text-moss">
                  helped grow.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-muted-foreground">
              A collection of digital products, identities, and experiments
              made with generous teams and curious minds.
            </p>
          </div>
        </MotionReveal>

        {projects.length ? (
          <div className="grid gap-6 lg:grid-cols-12">
            {projects.slice(0, 4).map((project, index) => (
              <MotionReveal
                key={project.id ?? project.title}
                delay={index * 0.08}
                className={cn(
                  index === 0 && "lg:col-span-7",
                  index === 1 && "lg:col-span-5",
                  index === 2 && "lg:col-span-5",
                  index === 3 && "lg:col-span-7",
                )}
              >
                <WorkCard project={project} index={index} />
              </MotionReveal>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
            No projects to show yet — once Firebase is configured, projects
            with `display: true` appear here.
          </p>
        )}
      </section>

      {/* ---------- Values (Tech with tenderness) ---------- */}
      <section id="about" className="relative scroll-mt-28 overflow-hidden bg-moss text-paper">
        <div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-sage/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
          <MotionReveal>
            <div>
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-[#efd9a7]">
                02 · About the practice
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] sm:text-6xl">
                Tech with
                <br />
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  tenderness.
                </span>
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-8 text-paper/70">
                I’m Sai, a designer and creative technologist interested in
                the space between systems and sensations.
              </p>
              <p className="mt-5 max-w-lg text-lg leading-8 text-paper/70">
                My work is guided by a simple belief: the most powerful
                technology doesn’t ask us to become more machine-like. It
                helps us become more fully human.
              </p>
              <Link
                href="/#contact"
                className="mt-9 inline-flex items-center gap-3 border-b border-gold pb-2 text-sm text-[#efd9a7] transition hover:text-paper"
              >
                Start a conversation
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </MotionReveal>

          <div className="relative">
            <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-paper/50">
              The things I bring to the table
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {HOME_VALUES.map((value, index) => {
                const Icon = value.icon;
                return (
                  <MotionReveal key={value.title} delay={index * 0.08}>
                    <div className="h-full rounded-[1.5rem] border border-paper/15 bg-paper/5 p-6 transition hover:bg-paper/10">
                      <Icon className="text-2xl text-[#efd9a7]" aria-hidden="true" />
                      <h3 className="mt-8 font-display text-2xl font-bold">
                        {value.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-paper/60">
                        {value.copy}
                      </p>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Notes preview ---------- */}
      <section id="notes" className="mx-auto max-w-7xl scroll-mt-28 px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                03 · Notes from the garden
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                Thoughts in
                <br />
                <span className="font-script font-normal tracking-normal text-moss">
                  progress.
                </span>
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-terracotta transition hover:text-clay"
            >
              See all notes
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </MotionReveal>

        {articles.length ? (
          <div className="grid gap-6 md:grid-cols-3">
            {articles.map((article, index) => (
              <MotionReveal key={article.id} delay={index * 0.08}>
                <ArticleCard article={article} index={index} />
              </MotionReveal>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
            Notes will appear here once articles are fetched from Prismic.
          </p>
        )}
      </section>

      {/* ---------- Winding path (real milestones) ---------- */}
      {timeline.length ? (
        <section id="resume" className="scroll-mt-28 border-y border-ink/10 bg-gold/10">
          <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
            <MotionReveal>
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                    04 · The path so far
                  </div>
                  <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                    A winding{" "}
                    <span className="font-script font-normal tracking-normal text-moss">
                      path.
                    </span>
                  </h2>
                </div>
                <Link
                  href={resumeHref}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-11 rounded-full border-ink/20 px-5 text-sm hover:border-terracotta hover:bg-terracotta hover:text-paper",
                  })}
                >
                  Download resume
                  <Download className="ml-2 size-4" />
                </Link>
              </div>
            </MotionReveal>

            <div className="relative">
              <svg
                aria-hidden="true"
                className="absolute left-[22px] top-5 hidden h-[calc(100%-40px)] w-24 md:block"
                viewBox="0 0 96 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
              >
                <path
                  d="M26 0C75 75 16 131 55 196C88 252 16 309 47 370C79 431 15 496 51 600"
                  stroke="#91A889"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>

              <div className="relative space-y-10 md:space-y-0">
                {timeline.map((item, index) => (
                  <MotionReveal key={`${item.title}-${index}`} delay={index * 0.05}>
                    <div
                      className={cn(
                        "grid gap-5 md:grid-cols-[150px_1fr] md:items-start md:pl-36",
                        index > 0 && "md:pt-16",
                      )}
                    >
                      <div
                        className={cn(
                          "pt-1 font-mono text-xs",
                          item.current ? "text-terracotta" : "text-muted-foreground",
                        )}
                      >
                        {item.meta}
                      </div>
                      <div
                        className={cn(
                          "relative rounded-[1.5rem] p-7",
                          item.current
                            ? "bg-paper shadow-sm"
                            : "border border-ink/10 bg-cream",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute -left-[121px] top-1/2 hidden h-5 w-5 -translate-y-1/2 rounded-full border-4 bg-cream md:block",
                            DOT_CLASSES[index % DOT_CLASSES.length],
                          )}
                        />
                        <h3 className="font-display text-2xl font-bold text-ink">
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 transition hover:text-terracotta"
                            >
                              {item.title}
                              <ArrowUpRight className="size-5 text-terracotta" />
                            </a>
                          ) : (
                            item.title
                          )}
                        </h3>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                          {item.copy}
                        </p>
                        {item.tags?.length ? (
                          <div className="mt-6 flex flex-wrap gap-2 text-xs text-moss">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-moss/20 px-3 py-1.5"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- Contact ---------- */}
      <section id="contact" className="relative scroll-mt-28 overflow-hidden bg-terracotta text-paper">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-paper/20" aria-hidden="true" />
        <div className="absolute -bottom-44 left-20 h-96 w-96 rounded-full border border-paper/10" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-32 lg:grid-cols-[1.1fr_.9fr] lg:px-10">
          <MotionReveal>
            <div className="relative z-10 max-w-2xl">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-paper/70">
                05 · Open invitation
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.065em] sm:text-8xl">
                Let’s make
                <br />
                something{" "}
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  grow.
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-paper/75">
                Have a thoughtful problem, a strange idea, or a project that
                could use a little more life? I’d love to hear about it.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-10 inline-flex items-center gap-4 border-b-2 border-gold pb-3 text-xl text-paper transition hover:text-[#efd9a7]"
              >
                {SITE.email}
                <ArrowUpRight className="size-5" />
              </a>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.15}>
            <div className="relative z-10 rounded-[2rem] bg-paper p-7 text-ink shadow-xl lg:p-9">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Send a note
              </div>
              <ContactForm />
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
