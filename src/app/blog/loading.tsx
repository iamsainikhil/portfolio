// Instant shell while the notes list's Prismic read resolves.
export default function BlogLoading() {
  return (
    <div
      className="mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pt-20"
      aria-busy="true"
    >
      <span className="sr-only">Loading notes…</span>
      <div aria-hidden="true">
        <div className="h-12 w-2/3 animate-pulse rounded-2xl bg-ink/10 sm:h-16" />
        <div className="mt-4 h-12 w-1/2 animate-pulse rounded-2xl bg-ink/10 sm:h-16" />
        <div className="mt-8 h-5 w-96 max-w-full animate-pulse rounded-full bg-ink/10" />
        <div className="mt-16 aspect-[16/7] w-full animate-pulse rounded-[2rem] bg-ink/10" />
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="rounded-[2rem] border border-ink/10 bg-paper p-7 lg:p-9"
            >
              <div className="aspect-[16/10] w-full animate-pulse rounded-[1.5rem] bg-ink/10" />
              <div className="mt-8 h-8 w-3/4 animate-pulse rounded-xl bg-ink/10" />
              <div className="mt-4 h-4 w-full animate-pulse rounded-full bg-ink/10" />
              <div className="mt-3 h-4 w-2/3 animate-pulse rounded-full bg-ink/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
