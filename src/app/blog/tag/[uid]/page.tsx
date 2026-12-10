import { getArticlesByTag } from "@/lib/prismic/queries";
import { ArticleCard } from "@/components/article-card";

export const revalidate = 60;

export default async function TagPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const articles = await getArticlesByTag(uid);

  return (
    <section className="py-12">
      <h1 className="text-4xl font-bold tracking-tight">Tag: {uid}</h1>
      {articles.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-neutral-400">No articles with this tag.</p>
      )}
    </section>
  );
}
