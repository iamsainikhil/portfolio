import type { Metadata } from "next";
import Link from "next/link";
import * as prismic from "@prismicio/client";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { getArticles } from "@/lib/prismic/queries";
import { BlogSearch, type BlogListItem } from "@/components/blog-search";
import { RssSubscribe } from "@/components/rss-subscribe";
import { SITE_URL } from "@/lib/site";
import { HeroVisual } from "@/components/decorations";
import { HeroWebGL } from "@/components/hero-webgl";
import { MotionReveal } from "@/components/motion-reveal";
import { buttonVariants } from "@/components/ui/button";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Notes & Blog | Sai Nikhil",
  description:
    "Field notes on full-stack engineering, experimentation, architecture, and AI developer tooling.",
};

function toListItem(article: Awaited<ReturnType<typeof getArticles>>[number]): BlogListItem {
  const image = article.data.article_image;
  const created = article.data.created ? new Date(article.data.created) : null;
  const dateShort = created
    ? `${String(created.getMonth() + 1).padStart(2, "0")}.${String(created.getDate()).padStart(2, "0")}.${String(created.getFullYear()).slice(-2)}`
    : "";
  return {
    id: article.id,
    uid: article.uid ?? "",
    title: prismic.asText(article.data.title) || article.uid || "Untitled",
    excerpt: prismic.asText(article.data.excerpt),
    categoryLabel: article.tags?.[0] ?? "Notes",
    readLabel: article.data.read_time ? `${article.data.read_time} min read` : "",
    dateLabel: created
      ? created.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "",
    dateShort,
    tags: article.tags ?? [],
    imageUrl:
      prismic.isFilled.image(image) && image.url ? image.url : undefined,
    imageAlt: prismic.isFilled.image(image) ? image.alt ?? undefined : undefined,
  };
}

export default async function BlogPage() {
  const articles = await getArticles(100);
  const items = articles.filter((article) => article.uid).map(toListItem);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-10 lg:pb-28 lg:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_.8fr]">
          <div>
            <MotionReveal y={16}>
              <div className="mb-7 flex items-center gap-3 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
                01 · Notes &amp; Blog
              </div>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.9] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7.2rem]">
                Ideas in{" "}
                <span className="font-script font-normal tracking-normal text-moss">
                  motion.
                </span>
              </h1>
            </MotionReveal>
            <MotionReveal delay={0.2}>
              <p className="mt-9 max-w-xl text-lg leading-8 text-muted-foreground">
                Field notes on full-stack engineering, experimentation,
                architecture, and AI developer tooling, what shipped,
                what the data said, and what I’d do differently.
              </p>
            </MotionReveal>
            <MotionReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#all-notes"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-4 rounded-full bg-terracotta px-6 text-sm font-semibold text-paper hover:bg-clay",
                  })}
                >
                  Browse all notes
                  <ArrowDown className="size-4" />
                </a>
                <Link
                  href="/"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  Back to portfolio
                </Link>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.25} y={32}>
            <HeroVisual
              size="about"
              centerTop="keep"
              centerScript="wondering"
              badgeText={
                <>
                  notes worth
                  <br />
                  keeping
                </>
              }
              noteScript="read"
              noteText="slowly, think deeply."
            >
              <HeroWebGL />
            </HeroVisual>
          </MotionReveal>
        </div>
      </section>

      {/* ---------- Search / featured / archive (client filtering) ---------- */}
      <BlogSearch items={items} />

      {/* ---------- Newsletter ---------- */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-paper p-8 sm:p-12">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
            <div className="relative z-10 grid items-center gap-10 md:grid-cols-[1fr_auto]">
              <div>
                <div className="mb-4 font-mono text-xs uppercase tracking-[.18em] text-terracotta">
                  Stay curious
                </div>
                <h2 className="font-display text-4xl font-bold tracking-[-.05em] text-ink sm:text-5xl">
                  New notes, occasionally.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">
                  No noise, no growth hacks, follow along in your
                  favorite feed reader. New notes land there
                  automatically; no email, no tracking.
                </p>
              </div>
              <RssSubscribe feedUrl={`${SITE_URL}/feed.xml`} />
            </div>
          </div>
        </MotionReveal>
      </section>

      {/* ---------- About CTA ---------- */}
      <section className="relative overflow-hidden bg-terracotta text-paper">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-paper/20" aria-hidden="true" />
        <div className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
          <MotionReveal>
            <div className="relative z-10 max-w-3xl">
              <div className="mb-5 font-mono text-xs uppercase tracking-[.18em] text-paper/70">
                Next stop
              </div>
              <h2 className="font-display text-6xl font-bold leading-[.9] tracking-[-.065em] sm:text-8xl">
                Want to know
                <br />
                <span className="font-script font-normal tracking-normal text-[#efd9a7]">
                  the person
                </span>{" "}
                behind
                <br />
                the notes?
              </h2>
              <Link
                href="/about"
                className="mt-10 inline-flex items-center gap-4 border-b-2 border-gold pb-3 text-lg text-paper transition hover:text-[#efd9a7]"
              >
                More about me
                <ArrowUpRight className="size-5" />
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
