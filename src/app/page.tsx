import Link from "next/link";
import {
  ArrowDownRight,
  CodeXml,
  FileText,
  Mail,
} from "lucide-react";
import { getProjects } from "@/lib/data/firestore";
import { getLatestArticles } from "@/lib/prismic/queries";
import { isFirebaseConfigured, missingFirebaseEnv } from "@/lib/firebase/client";
import { EXPERIENCE, HERO } from "@/lib/content";
import { SITE } from "@/lib/site";
import { ArticleCard } from "@/components/article-card";
import { BookCallButton } from "@/components/book-call-button";
import { ContactForm } from "@/components/contact-form";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
import { BuildLoop } from "@/components/build-loop";
import { WorkCard } from "@/components/work-card";
import { buttonVariants } from "@/components/ui/button";
import { WindingTimeline } from "@/components/winding-timeline";

export const revalidate = 60;

export default async function Home() {
  const [projects, articles] = await Promise.all([
    getProjects(),
    getLatestArticles(3),
  ]);

  const resumeHref = "/resume";

  return (
    <>
      <section
        id="home"
        className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-12 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:pb-20 lg:pt-20"
      >
        <div className="relative z-10">
          <MotionReveal y={16}>
            <HeroEyebrow icon={CodeXml}>Senior Software Engineer at Squarespace</HeroEyebrow>
          </MotionReveal>

          <MotionReveal delay={0.1}>
            <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.94] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7.2rem]">
              {HERO.titleTop}{" "}
              <span className="relative inline-block text-terracotta">
                {HERO.titleAccent}
                <Squiggle />
              </span>
              <br />
              <span className="font-display text-moss">
                {HERO.titleScript}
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
                    "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
                })}
              >
                Explore my work
                <ArrowDownRight className="size-4" />
              </Link>
              <Link
                href={resumeHref}
                className={buttonVariants({
                  variant: "outline",
                  className:
                    "min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                })}
              >
                Resume
                <FileText className="size-4" aria-hidden="true" />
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
            noteScript="never"
            noteText="stop learning."
          >
            <HeroWebGL />
          </HeroVisual>
        </MotionReveal>
      </section>
      <section
        id="work"
        className="mx-auto max-w-7xl px-6 pb-12 pt-16 lg:px-10 lg:pb-14 lg:pt-20"
      >
        <MotionReveal>
          <div className="mb-14 flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Projects
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl lg:text-7xl">
                Products &amp; tools
                <br />
                <span className="font-display text-moss">
                  I’ve shipped.
                </span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-terracotta transition hover:text-clay"
            >
              Browse all projects
            </Link>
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
      <section id="notes" className="border-y border-ink/10 bg-paper">
        <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:px-10 lg:pb-20 lg:pt-14">
          <MotionReveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                  Writing
                </div>
                <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                  Notes &amp;{" "}
                  <span className="font-display text-moss">
                    build guides.
                  </span>
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm text-terracotta transition hover:text-clay"
              >
                Browse all notes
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
            <p className="rounded-3xl border border-dashed border-ink/20 bg-cream p-8 text-sm text-muted-foreground">
              Notes will appear here once articles are fetched from Prismic.
            </p>
          )}
        </div>
      </section>
      <section id="about" className="relative overflow-hidden bg-moss text-bone">
        <div className="absolute -right-24 top-10 h-96 w-96 rounded-full bg-sage/20 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-16 px-6 pb-16 pt-12 lg:grid-cols-[.9fr_1.1fr] lg:px-10 lg:pb-20 lg:pt-14">
          <MotionReveal>
            <div>
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-sand">
                HOW I BUILD
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] sm:text-6xl">
                Engineering
                <br />
                with{" "}
                <span className="font-display text-sand">
                  clarity.
                </span>
              </h2>
              <p className="mt-8 max-w-lg text-lg leading-8 text-bone/70">
                Great engineering turns complex problems into calm, dependable software. I focus on clear trade-offs, fast feedback, and foundations built to evolve with the product.
              </p>
              <Link
                href="/#contact"
                className="mt-9 inline-flex items-center gap-1.5 border-b border-gold pb-2 text-sm text-sand transition hover:text-bone"
              >
                Contact me
              </Link>
            </div>
          </MotionReveal>

          <div className="relative flex flex-col justify-center">
            <MotionReveal delay={0.1} y={24}>
              <BuildLoop />
            </MotionReveal>
          </div>
        </div>
      </section>
      <section id="resume" className="border-y border-ink/10 bg-gold/10">
          <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:px-10 lg:pb-20 lg:pt-14">
            <MotionReveal>
              <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                    Career Path
                  </div>
                  <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                    Where I’ve
                    <br />
                    <span className="font-display text-moss">
                      built.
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
                  Resume
                  <FileText className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </MotionReveal>

            <WindingTimeline items={EXPERIENCE} variant="home" />
          </div>
      </section>
      <section id="contact" className="relative overflow-hidden bg-terracotta text-bone">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-bone/20" aria-hidden="true" />
        <div className="absolute -bottom-44 left-20 h-96 w-96 rounded-full border border-bone/10" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 pb-20 pt-16 lg:grid-cols-[1.1fr_.9fr] lg:px-10 lg:pb-24 lg:pt-20">
          <MotionReveal>
            <div className="relative z-10 max-w-2xl">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-bone/70">
                Let’s work together
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.065em] sm:text-8xl">
                Let’s build
                <br />
                something{" "}
                <span className="font-display text-sand">
                  useful.
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-bone/75">
                Open to senior/staff software engineering roles and thoughtful collaborations.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <BookCallButton />
                <a
                  href={`mailto:${SITE.email}`}
                  aria-label={`Email ${SITE.name} at ${SITE.email}`}
                  title="Email me"
                  data-cursor="Email me"
                  data-cursor-accent="#EFD9A7"
                  className={buttonVariants({
                    variant: "outline",
                    size: "icon",
                    className:
                      "size-12 shrink-0 rounded-full border-bone/40 bg-transparent text-bone transition hover:border-bone hover:bg-bone/10 hover:text-bone",
                  })}
                >
                  <Mail className="size-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.15}>
            <div className="relative z-10 rounded-[2rem] bg-paper p-7 text-ink shadow-xl dark:shadow-[0_18px_45px_rgba(0,0,0,0.5)] lg:p-9">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                Start a conversation
              </div>
              <ContactForm />
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
