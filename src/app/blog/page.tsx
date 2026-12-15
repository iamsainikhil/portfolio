import type { Metadata } from "next";
import * as prismic from "@prismicio/client";
import { ArrowDownRight, ArrowUpRight, NotebookPen } from "lucide-react";
import { BLOG_HERO } from "@/lib/content";
import { getArticles } from "@/lib/prismic/queries";
import {
  articleCategory,
  articleExcerpt,
  articleTags,
  articleTitle,
} from "@/lib/prismic/display";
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
  description: BLOG_HERO.subcopy,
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
    title: articleTitle(article) || article.uid || "Untitled",
    excerpt: articleExcerpt(article),
    categoryLabel: articleCategory(article, "Notes"),
    readLabel: article.data.read_time ? `${article.data.read_time} min read` : "",
    dateLabel: created
      ? created.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "",
    dateShort,
    tags: articleTags(article),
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
      <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pb-28 lg:pt-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_.8fr]">
          <div>
            <MotionReveal y={16}>
              <HeroEyebrow icon={NotebookPen}>{BLOG_HERO.eyebrow}</HeroEyebrow>
            </MotionReveal>
            <MotionReveal delay={0.1}>
              <h1 className="max-w-4xl font-display text-6xl font-bold leading-[.9] tracking-[-.065em] text-ink sm:text-7xl lg:text-[7.2rem]">
                {BLOG_HERO.titleTop}{" "}
                <span className="relative inline-block font-display text-moss">
                  {BLOG_HERO.titleAccent}
                  <Squiggle />
                </span>
              </h1>
            </MotionReveal>
            <MotionReveal delay={0.2}>
              <p className="mt-9 max-w-xl text-lg leading-8 text-muted-foreground">
                {BLOG_HERO.subcopy}
              </p>
            </MotionReveal>
            <MotionReveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#all-notes"
                  className={buttonVariants({
                    className:
                      "min-h-12 gap-2 rounded-full bg-terracotta px-6 text-sm font-semibold text-bone dark:text-[#140c0a] hover:bg-clay",
                  })}
                >
                  Browse all notes
                  <ArrowDownRight className="size-4" />
                </a>
                <a
                  href="/feed.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: "outline",
                    className:
                      "min-h-12 gap-2 rounded-full border-ink/20 px-6 text-sm hover:border-moss hover:text-moss",
                  })}
                >
                  Subscribe via RSS
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </MotionReveal>
          </div>

          <MotionReveal delay={0.25} y={32}>
            <HeroVisual
              size="about"
              centerTop="always"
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
      <BlogSearch items={items} />
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-10 lg:px-10">
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-[.18em] text-terracotta">
                Stay Updated
              </div>
              <p className="mt-1 max-w-lg text-sm text-muted-foreground">
                Prefer reading in an RSS reader? Subscribe directly
                to the feed.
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
