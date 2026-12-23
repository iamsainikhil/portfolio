// Shared loading skeletons for the projects/notes routes.
//
// The detail routes are nested under the list segments, so a
// navigation to /projects/[id] can render the parent
// projects/loading.tsx first (same for /blog/[uid]). The parent
// shells therefore pick their skeleton from the target pathname
// (see the loading.tsx files) instead of always showing the list
// shape. Each skeleton mirrors its real page block for block so the
// swap to content does not jump.

export function ProjectDetailSkeleton() {
  return (
    <div
      className="mx-auto max-w-7xl px-6 pb-28 pt-12 lg:px-10 lg:pt-20"
      aria-busy="true"
    >
      <span className="sr-only">Loading project…</span>
      <div className="mx-auto max-w-4xl" aria-hidden="true">
        <div className="h-5 w-28 animate-pulse rounded-full bg-ink/10" />

        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-2">
            <div className="h-7 w-20 animate-pulse rounded-full bg-ink/10" />
            <div className="h-7 w-24 animate-pulse rounded-full bg-ink/10" />
            <div className="h-7 w-16 animate-pulse rounded-full bg-ink/10" />
          </div>

          <div className="mt-6 space-y-3">
            <div className="h-12 w-4/5 animate-pulse rounded-2xl bg-ink/10 sm:h-16 lg:h-20" />
            <div className="h-12 w-3/5 animate-pulse rounded-2xl bg-ink/10 sm:h-16 lg:h-20" />
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
            <div className="h-5 w-11/12 animate-pulse rounded-full bg-ink/10" />
            <div className="h-5 w-2/3 animate-pulse rounded-full bg-ink/10" />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="h-12 w-40 animate-pulse rounded-full bg-ink/10" />
            <div className="h-12 w-32 animate-pulse rounded-full bg-ink/10" />
            <div className="h-12 w-28 animate-pulse rounded-full bg-ink/10" />
          </div>
        </div>

        <div className="mx-auto mt-12 aspect-[1916/1102] w-full max-w-4xl animate-pulse rounded-[1.5rem] bg-ink/10" />

        <div className="mt-16">
          <div className="h-9 w-60 animate-pulse rounded-xl bg-ink/10" />
          <div className="mt-6 space-y-2.5">
            <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
            <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
            <div className="h-5 w-5/6 animate-pulse rounded-full bg-ink/10" />
            <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
            <div className="h-5 w-3/4 animate-pulse rounded-full bg-ink/10" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function NoteDetailSkeleton() {
  return (
    <div
      className="mx-auto max-w-7xl px-6 pb-28 pt-12 lg:px-10 lg:pt-20"
      aria-busy="true"
    >
      <span className="sr-only">Loading note…</span>
      <div aria-hidden="true">
        <div className="h-5 w-24 animate-pulse rounded-full bg-ink/10" />

        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto mt-10 h-6 w-44 animate-pulse rounded-full bg-ink/10" />
          <div className="mt-8 space-y-3">
            <div className="mx-auto h-12 w-4/5 animate-pulse rounded-2xl bg-ink/10 sm:h-14" />
            <div className="mx-auto h-12 w-3/5 animate-pulse rounded-2xl bg-ink/10 sm:h-14" />
          </div>
          <div className="mx-auto mt-8 h-5 w-72 animate-pulse rounded-full bg-ink/10" />
        </div>

        <div className="mx-auto mt-12 aspect-[1200/630] w-full max-w-5xl animate-pulse rounded-[2rem] bg-ink/10" />

        <div className="mx-auto mt-12 max-w-2xl space-y-2.5">
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-5/6 animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-full animate-pulse rounded-full bg-ink/10" />
          <div className="h-5 w-3/4 animate-pulse rounded-full bg-ink/10" />
        </div>

        <div className="mx-auto mt-16 max-w-2xl rounded-[2rem] border border-ink/10 bg-paper p-8">
          <div className="h-4 w-28 animate-pulse rounded-full bg-ink/10" />
          <div className="mt-5 flex items-center gap-4">
            <div className="h-14 w-14 shrink-0 animate-pulse rounded-full bg-ink/10" />
            <div className="flex-1 space-y-2.5">
              <div className="h-5 w-48 animate-pulse rounded-full bg-ink/10" />
              <div className="h-4 w-64 animate-pulse rounded-full bg-ink/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsListSkeleton() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading projects…</span>
      <div aria-hidden="true">
        <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_.8fr]">
            <div>
              <div className="h-6 w-36 animate-pulse rounded-full bg-ink/10" />
              <div className="mt-6 space-y-3">
                <div className="h-16 w-full animate-pulse rounded-2xl bg-ink/10 sm:h-20 lg:h-24" />
                <div className="h-16 w-2/3 animate-pulse rounded-2xl bg-ink/10 sm:h-20 lg:h-24" />
              </div>
              <div className="mt-9 space-y-2.5">
                <div className="h-5 w-full max-w-xl animate-pulse rounded-full bg-ink/10" />
                <div className="h-5 w-4/5 max-w-xl animate-pulse rounded-full bg-ink/10" />
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <div className="h-12 w-44 animate-pulse rounded-full bg-ink/10" />
                <div className="h-12 w-52 animate-pulse rounded-full bg-ink/10" />
              </div>
            </div>
            <div className="aspect-[4/3] w-full animate-pulse rounded-[2rem] bg-ink/10" />
          </div>
        </section>

        <section className="border-y border-ink/10 bg-paper">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="h-10 w-full max-w-md animate-pulse rounded-full bg-ink/10" />
            <div className="flex flex-wrap gap-2">
              <div className="h-9 w-28 animate-pulse rounded-full bg-ink/10" />
              <div className="h-9 w-24 animate-pulse rounded-full bg-ink/10" />
              <div className="h-9 w-24 animate-pulse rounded-full bg-ink/10" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-16 pt-16 lg:px-10 lg:pb-20 lg:pt-20">
          <div className="grid gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-[2rem] border border-ink/10 bg-paper p-7 lg:p-9"
              >
                <div className="aspect-[1916/1102] w-full animate-pulse rounded-[1.5rem] bg-ink/10" />
                <div className="mt-8 space-y-3">
                  <div className="h-9 w-3/4 animate-pulse rounded-xl bg-ink/10" />
                  <div className="h-9 w-1/2 animate-pulse rounded-xl bg-ink/10" />
                </div>
                <div className="mt-3 space-y-2.5">
                  <div className="h-4 w-full animate-pulse rounded-full bg-ink/10" />
                  <div className="h-4 w-2/3 animate-pulse rounded-full bg-ink/10" />
                </div>
                <div className="mt-7 h-5 w-28 animate-pulse rounded-full bg-ink/10" />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function BlogListSkeleton() {
  return (
    <div aria-busy="true">
      <span className="sr-only">Loading notes…</span>
      <div aria-hidden="true">
        <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_.8fr]">
            <div>
              <div className="h-6 w-36 animate-pulse rounded-full bg-ink/10" />
              <div className="mt-6 space-y-3">
                <div className="h-16 w-full animate-pulse rounded-2xl bg-ink/10 sm:h-20 lg:h-24" />
                <div className="h-16 w-2/3 animate-pulse rounded-2xl bg-ink/10 sm:h-20 lg:h-24" />
              </div>
              <div className="mt-9 space-y-2.5">
                <div className="h-5 w-full max-w-xl animate-pulse rounded-full bg-ink/10" />
                <div className="h-5 w-4/5 max-w-xl animate-pulse rounded-full bg-ink/10" />
              </div>
              <div className="mt-10 flex flex-wrap gap-3">
                <div className="h-12 w-44 animate-pulse rounded-full bg-ink/10" />
                <div className="h-12 w-40 animate-pulse rounded-full bg-ink/10" />
              </div>
            </div>
            <div className="aspect-[4/3] w-full animate-pulse rounded-[2rem] bg-ink/10" />
          </div>
        </section>

        <section className="border-y border-ink/10 bg-paper">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="h-10 w-full max-w-md animate-pulse rounded-full bg-ink/10" />
            <div className="flex flex-wrap gap-2">
              <div className="h-9 w-24 animate-pulse rounded-full bg-ink/10" />
              <div className="h-9 w-24 animate-pulse rounded-full bg-ink/10" />
              <div className="h-9 w-24 animate-pulse rounded-full bg-ink/10" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="h-11 w-72 animate-pulse rounded-2xl bg-ink/10 sm:h-12" />
          <div className="mt-10 rounded-[2rem] border border-ink/10 bg-paper p-7 lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
              <div>
                <div className="h-5 w-48 animate-pulse rounded-full bg-ink/10" />
                <div className="mt-6 space-y-3">
                  <div className="h-11 w-full animate-pulse rounded-xl bg-ink/10 sm:h-12" />
                  <div className="h-11 w-3/4 animate-pulse rounded-xl bg-ink/10 sm:h-12" />
                </div>
                <div className="mt-5 space-y-2.5">
                  <div className="h-5 w-full max-w-xl animate-pulse rounded-full bg-ink/10" />
                  <div className="h-5 w-5/6 max-w-xl animate-pulse rounded-full bg-ink/10" />
                </div>
                <div className="mt-8 h-6 w-40 animate-pulse rounded-full bg-ink/10" />
              </div>
              <div className="aspect-[1200/630] w-full animate-pulse rounded-[1.5rem] bg-ink/10" />
            </div>
          </div>
        </section>

        <section className="border-y border-ink/10 bg-gold/10">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
            <div className="h-11 w-80 animate-pulse rounded-2xl bg-ink/10 sm:h-12" />
            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-[2rem] border border-ink/10 bg-paper p-7"
                >
                  <div className="h-5 w-36 animate-pulse rounded-full bg-ink/10" />
                  <div className="my-8 aspect-[1200/630] w-full animate-pulse rounded-[1.5rem] bg-ink/10" />
                  <div className="space-y-3">
                    <div className="h-8 w-3/4 animate-pulse rounded-xl bg-ink/10" />
                    <div className="h-8 w-1/2 animate-pulse rounded-xl bg-ink/10" />
                  </div>
                  <div className="mt-4 space-y-2.5">
                    <div className="h-4 w-full animate-pulse rounded-full bg-ink/10" />
                    <div className="h-4 w-2/3 animate-pulse rounded-full bg-ink/10" />
                  </div>
                  <div className="mt-7 h-5 w-24 animate-pulse rounded-full bg-ink/10" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
