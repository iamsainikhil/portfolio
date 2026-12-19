// Instant shell while the project page's Firestore reads resolve, so a
// card click swaps pages immediately instead of freezing on the list.
export default function ProjectLoading() {
  return (
    <div
      className="mx-auto max-w-7xl px-6 pb-28 pt-12 lg:px-10 lg:pt-20"
      aria-busy="true"
    >
      <span className="sr-only">Loading project…</span>
      <div className="mx-auto max-w-4xl" aria-hidden="true">
        <div className="h-5 w-28 animate-pulse rounded-full bg-ink/10" />
        <div className="mt-10 flex flex-wrap gap-2">
          <div className="h-6 w-20 animate-pulse rounded-full bg-ink/10" />
          <div className="h-6 w-24 animate-pulse rounded-full bg-ink/10" />
          <div className="h-6 w-16 animate-pulse rounded-full bg-ink/10" />
        </div>
        <div className="mt-6 h-14 w-3/4 animate-pulse rounded-2xl bg-ink/10 sm:h-16 lg:h-20" />
        <div className="mt-4 h-14 w-1/2 animate-pulse rounded-2xl bg-ink/10 sm:h-16 lg:h-20" />
        <div className="mt-6 space-y-3">
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-5/6 animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-2/3 animate-pulse rounded-full bg-ink/10" />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <div className="h-12 w-40 animate-pulse rounded-full bg-ink/10" />
          <div className="h-12 w-32 animate-pulse rounded-full bg-ink/10" />
        </div>
        <div className="mt-12 aspect-[16/10] w-full animate-pulse rounded-[2rem] bg-ink/10" />
        <div className="mt-16 space-y-3">
          <div className="h-8 w-56 animate-pulse rounded-xl bg-ink/10" />
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-3/4 animate-pulse rounded-full bg-ink/10" />
        </div>
      </div>
    </div>
  );
}
