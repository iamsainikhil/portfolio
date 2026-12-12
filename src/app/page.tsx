import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CodeXml,
  Download,
} from "lucide-react";
import { getProjects } from "@/lib/data/firestore";
import { getArticles } from "@/lib/prismic/queries";
import { isFirebaseConfigured, missingFirebaseEnv } from "@/lib/firebase/client";
import { EXPERIENCE, HERO, HOME_VALUES, simpleIconSrc } from "@/lib/content";
import { SITE } from "@/lib/site";
import { ArticleCard } from "@/components/article-card";
import { ContactForm } from "@/components/contact-form";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
import { WorkCard } from "@/components/work-card";
import { buttonVariants } from "@/components/ui/button";
import { WindingTimeline } from "@/components/winding-timeline";

export const revalidate = 60;

export default async function Home() {
  const [projects, articles] = await Promise.all([
    getProjects(),
    getArticles(3),
  ]);

  const resumeHref = process.env.NEXT_PUBLIC_RESUME_URL || "/resume";

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section
        id="home"
        className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-12 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:pb-24 lg:pt-20"
      >
        <div className="relative z-10">
          <MotionReveal y={16}>
            <HeroEyebrow icon={CodeXml}>Senior Software Engineer</HeroEyebrow>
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
                    "min-h-12 gap-4 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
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
                More about me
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
      <section className="hidden border-y border-ink/10 bg-paper sm:block">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-7 text-center sm:flex-row sm:text-left lg:px-10">
          <p className="font-mono text-[10px] uppercase tracking-[.22em] text-muted-foreground">
            Currently exploring
          </p>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-moss">
            {HERO.exploring.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.label} className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="flex h-[18px] w-[18px] shrink-0 items-center justify-center"
                  >
                    {item.slug ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={simpleIconSrc(item.slug)}
                        alt=""
                        width={18}
                        height={18}
                        loading="lazy"
                        className="h-4 w-4 object-contain dark:brightness-0 dark:invert"
                      />
                    ) : Icon ? (
                      <Icon className="size-4 text-terracotta" aria-hidden="true" />
                    ) : null}
                  </span>
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Projects ---------- */}
      <section id="work" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Projects
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl lg:text-7xl">
                Work I’ve
                <br />
                <span className="font-script font-normal tracking-normal text-moss">
                  helped grow.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-muted-foreground">
              A selection of web apps, starter templates, and utilities
              I’ve designed, built, and shipped.
            </p>
          </div>
        </MotionReveal>

        {projects.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {projects.slice(0, 4).map((project, index) => (
              <MotionReveal
                key={project.id ?? project.title}
                delay={index * 0.08}
              >
                <WorkCard project={project} index={index} />
              </MotionReveal>
            ))}
          </div>
        ) : (
          <p className="rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
            No projects to show yet, no projects with `display: true` were
            returned from Firestore.
          </p>
        )}
      </section>

      {/* ---------- Values (How I work) ---------- */}
      <section id="about" className="relative overflow-hidden bg-moss text-bone">
        <div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-sage/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
          <MotionReveal>
            <div>
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-sand">
                How I work
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] sm:text-6xl">
                Engineering
                <br />
                with{" "}
                <span className="font-script font-normal tracking-normal text-sand">
                  rigor.
                </span>
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-8 text-bone/70">
                Day to day, that means dashboard architecture at
                Squarespace, experiments with real product questions, and
                code, my teammates can reason about. The rest of the time,
                I am automating something.
              </p>
              <p className="mt-5 max-w-lg text-lg leading-8 text-bone/70">
                I believe the best systems are the ones teams can reason
                about: clear RFCs and ADRs up front, measured experiments
                instead of opinions, and code written for the next
                engineer who inherits it.
              </p>
              <Link
                href="/#contact"
                className="mt-9 inline-flex items-center gap-3 border-b border-gold pb-2 text-sm text-sand transition hover:text-bone"
              >
                Start a conversation
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </MotionReveal>

          <div className="relative">
            <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-bone/50">
              What I bring to the table
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {HOME_VALUES.map((value, index) => {
                const Icon = value.icon;
                return (
                  <MotionReveal key={value.title} delay={index * 0.08}>
                    <div className="h-full rounded-[1.5rem] border border-bone/15 bg-bone/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-bone/35 hover:bg-bone/10 hover:shadow-xl">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bone/10 text-sand">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-6 font-display text-2xl font-bold">
                        {value.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-bone/60">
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
      <section id="notes" className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Notes &amp; writing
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
      <section id="resume" className="hidden border-y border-ink/10 bg-gold/10 md:block">
          <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
            <MotionReveal>
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                    The path so far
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
                      "min-h-11 rounded-full border-ink/20 px-5 text-sm hover:border-terracotta hover:bg-terracotta hover:text-bone dark:hover:text-[#140c0a]",
                  })}
                >
                  Download resume
                  <Download className="ml-2 size-4" />
                </Link>
              </div>
            </MotionReveal>

            <WindingTimeline items={EXPERIENCE} variant="home" />
          </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section id="contact" className="relative overflow-hidden bg-terracotta text-bone">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-bone/20" aria-hidden="true" />
        <div className="absolute -bottom-44 left-20 h-96 w-96 rounded-full border border-bone/10" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-32 lg:grid-cols-[1.1fr_.9fr] lg:px-10">
          <MotionReveal>
            <div className="relative z-10 max-w-2xl">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-bone/70">
                Open invitation
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.065em] sm:text-8xl">
                Let’s make
                <br />
                something{" "}
                <span className="font-script font-normal tracking-normal text-sand">
                  grow.
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-bone/75">
                Have an interesting engineering problem, a legacy system to
                modernize, or an experiment worth running? I’d love to hear
                about it.
              </p>
              <p className="mt-6 text-base text-bone/75">
                Prefer email?{" "}
                <a
                  href={`mailto:${SITE.email}`}
                  className="font-medium text-sand underline decoration-bone/40 underline-offset-4 transition hover:text-bone"
                >
                  {SITE.email}
                </a>
              </p>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.15}>
            <div className="relative z-10 rounded-[2rem] bg-paper p-7 text-ink shadow-xl dark:shadow-[0_18px_45px_rgba(0,0,0,0.5)] lg:p-9">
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
