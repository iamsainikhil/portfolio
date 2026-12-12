import type { Metadata } from "next";
import Link from "next/link";
import * as prismic from "@prismicio/client";
import { ArrowDown, NotebookPen } from "lucide-react";
import { getArticles } from "@/lib/prismic/queries";
import { BlogSearch, type BlogListItem } from "@/components/blog-search";
import { RssSubscribe } from "@/components/rss-subscribe";
import { SITE_URL } from "@/lib/site";
import { HeroEyebrow, HeroVisual, Squiggle } from "@/components/decorations";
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
      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_.8fr]">
          <div>
            <MotionReveal y={16}>
              <HeroEyebrow icon={NotebookPen}>Notes &amp; Blog</HeroEyebrow>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.9] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7.2rem]">
                Ideas in{" "}
                <span className="relative inline-block font-script font-normal tracking-normal text-moss">
                  motion.
                  <Squiggle />
                </span>
              </h1>
            </MotionReveal>
            <MotionReveal delay={0.2}>
              <p className="mt-9 max-w-xl text-lg leading-8 text-muted-foreground">
                Field notes on full-stack engineering, experimentation,
                architecture, and AI developer tooling, what shipped,
                what the data said, and what I’d do differently. I write
                these alone and occasionally, when a project or
                experiment teaches something worth keeping, for other
                developers building for the web.
              </p>
            </MotionReveal>
            <MotionReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#all-notes"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-4 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
                  })}
                >
                  Browse all notes
                  <ArrowDown className="size-4" />
                </a>
                <Link
                  href="/#work"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-3 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  Explore my work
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

      {/* ---------- RSS (slim strip) ---------- */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-10 lg:px-10">
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[.18em] text-terracotta">
                Stay curious
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                New notes, occasionally. No noise, no tracking, straight
                to your reader. Free to read, RSS only.
              </p>
            </div>
            <div className="w-full max-w-md shrink-0">
              <RssSubscribe feedUrl={`${SITE_URL}/feed.xml`} />
            </div>
          </div>
        </MotionReveal>
      </section>

    </>
  );
}
