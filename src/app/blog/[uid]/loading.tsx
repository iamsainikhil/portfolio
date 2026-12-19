// Instant shell while the note page's Prismic reads resolve, so a card
// click swaps pages immediately instead of freezing on the list.
export default function ArticleLoading() {
  return (
    <div
      className="mx-auto max-w-7xl px-6 pb-28 pt-12 lg:px-10 lg:pt-20"
      aria-busy="true"
    >
      <span className="sr-only">Loading note…</span>
      <div aria-hidden="true">
        <div className="h-5 w-24 animate-pulse rounded-full bg-ink/10" />
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="mx-auto h-6 w-40 animate-pulse rounded-full bg-ink/10" />
          <div className="mx-auto mt-8 h-12 w-4/5 animate-pulse rounded-2xl bg-ink/10 sm:h-14" />
          <div className="mx-auto mt-4 h-12 w-3/5 animate-pulse rounded-2xl bg-ink/10 sm:h-14" />
          <div className="mx-auto mt-8 h-5 w-64 animate-pulse rounded-full bg-ink/10" />
        </div>
        <div className="mx-auto mt-12 aspect-[16/8] w-full max-w-5xl animate-pulse rounded-[2rem] bg-ink/10" />
        <div className="mx-auto mt-12 max-w-2xl space-y-3">
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-5/6 animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-2/3 animate-pulse rounded-full bg-ink/10" />
        </div>
      </div>
    </div>
  );
}
