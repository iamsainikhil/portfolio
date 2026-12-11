import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  Box,
  CodeXml,
  Mail,
  MapPin,
  MonitorSmartphone,
  Server,
  Sparkles,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  getAbout,
  getAboutCards,
  getSkills,
} from "@/lib/data/firestore";
import type { Category, Skills } from "@/lib/firebase/types";
import {
  ABOUT_INTRO,
  ABOUT_INTRO_2,
  ABOUT_INTRO_3,
  ABOUT_VALUES,
} from "@/lib/content";
import { toArchiveAssetUrl, skillLabelFromUrl } from "@/lib/assets";
import { SITE } from "@/lib/site";
import { HeroWebGL } from "@/components/hero-webgl";
import { HeroVisual, Squiggle } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About — Sai Nikhil",
  description:
    "About Sai Nikhil — software engineer and designer blending creative thinking with clean code.",
};

function SkillRows({ category }: { category?: Category }) {
  if (!category?.images?.length) {
    return <p className="text-sm text-muted-foreground">Coming soon.</p>;
  }
  return (
    <ul className="mt-5 space-y-3">
      {category.images.map((image) => {
        const label = skillLabelFromUrl(image);
        return (
          <li
            key={`${label}-${image}`}
            className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground"
          >
            <span className="flex items-center gap-2.5">
              {/* Tiny legacy SVG tech icons from Firestore. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={toArchiveAssetUrl(image)}
                alt=""
                width={18}
                height={18}
                loading="lazy"
                className="h-[18px] w-[18px] object-contain"
              />
              {label}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
          </li>
        );
      })}
    </ul>
  );
}

interface GardenCard {
  title: string;
  icon: LucideIcon;
  className: string;
  iconClassName: string;
  categories: Array<Category | undefined>;
}

export default async function AboutPage() {
  const [about, aboutCards, skills] = await Promise.all([
    getAbout(),
    getAboutCards(),
    getSkills(),
  ]);
  const aboutCard = aboutCards[0];
  const location =
    [aboutCard?.city, aboutCard?.state].filter(Boolean).join(", ") ||
    "India · Remote worldwide";

  const gardenCards: GardenCard[] = [
    {
      title: skills?.frontEnd?.title ?? "Frontend",
      icon: MonitorSmartphone,
      className: "bg-paper shadow-sm",
      iconClassName: "bg-terracotta/15 text-terracotta",
      categories: [skills?.frontEnd],
    },
    {
      title: skills?.backEnd?.title ?? "Backend",
      icon: Server,
      className: "bg-gold/20",
      iconClassName: "bg-gold/25 text-clay",
      categories: [skills?.backEnd],
    },
    {
      title: "Design & Creative",
      icon: Box,
      className: "bg-sage/20",
      iconClassName: "bg-sage/30 text-moss",
      categories: [skills?.webDesign, skills?.uiDesign],
    },
    {
      title: "Tools & practice",
      icon: Wrench,
      className: "border border-ink/10 bg-cream",
      iconClassName: "bg-moss/10 text-moss",
      categories: [],
    },
  ];

  const specialities = skills?.specialities ?? [];

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-[1fr_.9fr] lg:px-10 lg:py-24">
          <div className="relative z-10">
            <MotionReveal y={16}>
              <div className="mb-8 flex items-center gap-3 text-sm text-moss">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sage/20">
                  <MapPin className="size-3.5" aria-hidden="true" />
                </span>
                About Sai Nikhil · {location} / everywhere
              </div>
            </MotionReveal>

            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.92] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7rem]">
                Who is{" "}
                <span className="relative inline-block text-terracotta">
                  Sai?
                  <Squiggle path="M4 14C52 4 128 4 214 11" />
                </span>
                <br />
                <span className="font-script font-normal tracking-normal text-moss">
                  Engineer.
                </span>{" "}
                Designer.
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
                  curious
                  <br />
                  by nature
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
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-3 lg:px-10">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Based in
              </div>
              <div className="mt-1 font-semibold text-moss">{location}</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-clay">
              <CodeXml className="size-5" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Focus
              </div>
              <div className="mt-1 font-semibold text-moss">
                Software · Design · AI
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
                Creative systems &amp; WebGL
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
                01 · The short version
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                A builder of{" "}
                <span className="font-script font-normal tracking-normal text-moss">
                  useful
                </span>{" "}
                things.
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
              {about?.desktopInfo ? (
                <div
                  className="mt-6 [&_p]:mb-6"
                  // First-party Firestore HTML from the Angular site.
                  dangerouslySetInnerHTML={{ __html: about.desktopInfo }}
                />
              ) : (
                <p className="mt-6">{ABOUT_INTRO_2}</p>
              )}
              <p className="mt-6">{ABOUT_INTRO_3}</p>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Skill matrix (specialities) ---------- */}
      <section className="border-y border-ink/10 bg-moss text-paper">
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="mb-14">
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-[#efd9a7]">
                02 · Skill matrix
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] sm:text-6xl">
                What I know{" "}
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  well.
                </span>
              </h2>
            </div>
          </MotionReveal>

          {skills ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {specialities.map((speciality, index) => (
                <MotionReveal key={speciality.title} delay={index * 0.08}>
                  <div className="h-full rounded-[1.5rem] border border-paper/15 bg-paper/5 p-6 transition hover:bg-paper/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={toArchiveAssetUrl(speciality.image)}
                      alt=""
                      width={44}
                      height={44}
                      loading="lazy"
                      className="h-11 w-11 object-contain"
                    />
                    <h3 className="mt-6 font-display text-2xl font-bold">
                      {speciality.title}
                    </h3>
                    <div
                      className="mt-5 h-1.5 w-16 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                  </div>
                </MotionReveal>
              ))}
              <MotionReveal delay={specialities.length * 0.08}>
                <div className="h-full rounded-[1.5rem] border border-paper/15 bg-paper/5 p-6">
                  <div className="font-mono text-[10px] uppercase tracking-[.22em] text-[#efd9a7]">
                    {skills.subTitle || "Tools & Technologies"}
                  </div>
                  <p className="mt-5 text-sm leading-6 text-paper/70">
                    {skills.caption}
                  </p>
                </div>
              </MotionReveal>
            </div>
          ) : (
            <p className="rounded-3xl border border-dashed border-paper/25 p-8 text-sm text-paper/70">
              Skills will appear here once the Firestore `skills` document
              is reachable.
            </p>
          )}
        </div>
      </section>

      {/* ---------- Working garden ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <MotionReveal>
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                03 · Tools of the trade
              </div>
              <h2 className="font-display text-5xl font-bold leading-none tracking-[-.055em] text-ink sm:text-6xl">
                My working{" "}
                <span className="font-script font-normal tracking-normal text-moss">
                  garden.
                </span>
              </h2>
            </div>
            <span className="hidden font-mono text-xs text-muted-foreground md:block">
              stack.json / current
            </span>
          </div>
        </MotionReveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {gardenCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <MotionReveal key={card.title} delay={index * 0.08}>
                <div
                  className={cn(
                    "h-full rounded-[1.5rem] p-6 transition hover:-translate-y-1",
                    card.className,
                  )}
                >
                  <div
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full",
                      card.iconClassName,
                    )}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-bold text-ink">
                    {card.title}
                  </h3>
                  {card.categories.length ? (
                    card.categories.map((category) => (
                      <SkillRows key={category?.title} category={category} />
                    ))
                  ) : (
                    <ul className="mt-5 space-y-3">
                      {specialities.map((speciality) => (
                        <li
                          key={speciality.title}
                          className="flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground"
                        >
                          {speciality.title}
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage"
                            aria-hidden="true"
                          />
                        </li>
                      ))}
                    </ul>
                  )}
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
                04 · What I bring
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

      {/* ---------- CTA ---------- */}
      <section className="relative overflow-hidden bg-terracotta text-paper">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-paper/20" aria-hidden="true" />
        <div className="absolute -bottom-44 left-24 h-96 w-96 rounded-full border border-paper/10" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 py-32 lg:px-10">
          <MotionReveal>
            <div className="max-w-4xl">
              <div className="mb-6 font-mono text-xs uppercase tracking-[.18em] text-paper/70">
                05 · Keep exploring
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.065em] sm:text-8xl">
                Curious about
                <br />
                the{" "}
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  details?
                </span>
              </h2>
              <p className="mt-8 max-w-xl text-lg leading-8 text-paper/75">
                Explore the work, read the notes, or follow the winding
                path of my experience.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/#work"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-3 rounded-full bg-paper px-6 text-sm font-semibold text-terracotta hover:bg-gold hover:text-paper",
                  })}
                >
                  Selected work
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
                <a
                  href={`mailto:${SITE.email}`}
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-paper/60 bg-transparent px-6 text-sm text-paper hover:border-paper hover:bg-paper hover:text-terracotta",
                  })}
                >
                  Get in touch
                  <Mail className="size-4" />
                </a>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
