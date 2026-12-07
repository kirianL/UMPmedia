export default function NewsArticleLoading() {
  return (
    <div className="relative min-h-screen bg-[#f6f6f3] text-[#111111] overflow-x-clip">
      <div
        className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-20"
        aria-busy="true"
        aria-live="polite"
      >
        <span className="sr-only">Cargando noticia</span>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left rail: about + topics */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 space-y-6">
              <div className="h-12 animate-pulse rounded-xl bg-neutral-200/70 motion-reduce:animate-none" />
              <div className="space-y-3 pt-2">
                <div className="h-3 w-20 animate-pulse rounded bg-neutral-200/70 motion-reduce:animate-none" />
                <div className="h-3 w-full animate-pulse rounded bg-neutral-200/50 motion-reduce:animate-none" />
                <div className="h-3 w-4/5 animate-pulse rounded bg-neutral-200/50 motion-reduce:animate-none" />
                <div className="h-3 w-3/5 animate-pulse rounded bg-neutral-200/50 motion-reduce:animate-none" />
              </div>
            </div>
          </aside>

          {/* Main article skeleton */}
          <main className="lg:col-span-6">
            <div className="rounded-2xl border border-neutral-200/80 bg-white p-6 sm:p-10 md:p-12">
              <div className="mb-6 flex items-center gap-3 border-b border-neutral-100 pb-4">
                <div className="h-3 w-24 animate-pulse rounded bg-neutral-200/70 motion-reduce:animate-none" />
              </div>

              <div className="space-y-3">
                <div className="h-3 w-40 animate-pulse rounded bg-neutral-200/60 motion-reduce:animate-none" />
                <div className="h-9 w-full animate-pulse rounded bg-neutral-200/80 motion-reduce:animate-none" />
                <div className="h-9 w-4/5 animate-pulse rounded bg-neutral-200/80 motion-reduce:animate-none" />
              </div>

              <div className="mt-8 aspect-[16/10] w-full animate-pulse rounded-2xl bg-neutral-200/70 motion-reduce:animate-none sm:aspect-[16/9]" />

              <div className="mt-8 space-y-3">
                <div className="h-4 w-full animate-pulse rounded bg-neutral-200/60 motion-reduce:animate-none" />
                <div className="h-4 w-full animate-pulse rounded bg-neutral-200/60 motion-reduce:animate-none" />
                <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-200/60 motion-reduce:animate-none" />
                <div className="h-4 w-full animate-pulse rounded bg-neutral-200/50 motion-reduce:animate-none" />
                <div className="h-4 w-5/6 animate-pulse rounded bg-neutral-200/50 motion-reduce:animate-none" />
              </div>
            </div>
          </main>

          {/* Right rail: authors + share */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-28 space-y-8">
              <div className="space-y-3">
                <div className="h-3 w-16 animate-pulse rounded bg-neutral-200/70 motion-reduce:animate-none" />
                <div className="h-14 animate-pulse rounded-xl bg-neutral-200/60 motion-reduce:animate-none" />
              </div>
              <div className="space-y-3">
                <div className="h-3 w-16 animate-pulse rounded bg-neutral-200/70 motion-reduce:animate-none" />
                <div className="flex gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-10 w-10 animate-pulse rounded-lg bg-neutral-200/60 motion-reduce:animate-none"
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
