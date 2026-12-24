import { ArrowLeft, FolderOpen } from "lucide-react";
import { PrefetchLink } from "@/components/prefetch-link";
import { getArticlesByCategoryUID } from "@/lib/prismic/queries";
import { ArticleCard } from "@/components/article-card";
import { HeroEyebrow } from "@/components/decorations";
import { MotionReveal } from "@/components/motion-reveal";

export const revalidate = 60;

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const articles = await getArticlesByCategoryUID(uid);

  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 pt-12 lg:px-10 lg:pt-20">
      <PrefetchLink
        href="/blog#all-notes"
        prefetch={true}
        className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-moss transition hover:text-terracotta"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All notes
      </PrefetchLink>
      <MotionReveal>
        <HeroEyebrow icon={FolderOpen}>Notes · Category</HeroEyebrow>
        <h1 className="font-display text-5xl font-bold capitalize leading-none tracking-[-.055em] text-ink sm:text-6xl">
          {uid.replace(/-/g, " ")}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
          {articles.length} {articles.length === 1 ? "note" : "notes"} filed
          under this category.
        </p>
      </MotionReveal>

      {articles.length ? (
        <div className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {articles.map((article, index) => (
            <MotionReveal key={article.id} delay={index * 0.06}>
              <ArticleCard article={article} index={index} />
            </MotionReveal>
          ))}
        </div>
      ) : (
        <p className="mt-14 rounded-3xl border border-dashed border-ink/20 bg-paper p-8 text-sm text-muted-foreground">
          No articles in this category yet.
        </p>
      )}
    </section>
  );
}
