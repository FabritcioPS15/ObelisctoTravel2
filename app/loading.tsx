export default function Loading() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Cargando">
      {/* Banner skeleton */}
      <div className="h-[35vh] min-h-[280px] w-full bg-muted" />

      <div className="mx-auto max-w-[1400px] px-4 py-16 lg:px-8">
        {/* Heading skeleton */}
        <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
          <div className="mx-auto h-4 w-40 rounded-full bg-muted" />
          <div className="mx-auto h-9 w-3/4 rounded-xl bg-muted" />
          <div className="mx-auto h-4 w-1/2 rounded-lg bg-muted" />
        </div>

        {/* Cards grid skeleton */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-2xl border border-border bg-card">
              <div className="h-56 bg-muted" />
              <div className="space-y-3 p-6">
                <div className="h-5 w-3/4 rounded-lg bg-muted" />
                <div className="h-4 w-full rounded-lg bg-muted" />
                <div className="h-4 w-2/3 rounded-lg bg-muted" />
                <div className="flex items-center justify-between pt-2">
                  <div className="h-4 w-20 rounded-lg bg-muted" />
                  <div className="h-8 w-8 rounded-full bg-muted" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
