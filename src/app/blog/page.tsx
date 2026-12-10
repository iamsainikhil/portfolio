import { getArticles } from "@/lib/prismic/queries";
import { ArticleCard } from "@/components/article-card";

export const revalidate = 60;

export default async function BlogPage() {
  const articles = await getArticles(100);

  return (
    <section className="py-12">
      <h1 className="text-4xl font-bold tracking-tight">Blog</h1>
      <p className="mt-3 text-neutral-400">
        Articles from Prismic (`article` documents, newest first) — the
        same content as the old blog, now under this domain.
      </p>

      {articles.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="mt-8 rounded-xl border border-dashed border-neutral-800 p-6 text-sm text-neutral-500">
          No articles loaded. Check `PRISMIC_REPOSITORY_NAME` (and
          `PRISMIC_ACCESS_TOKEN` if the repository is private) in
          `.env.local` / Vercel env vars.
        </p>
      )}
    </section>
  );
}
