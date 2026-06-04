export default function DashboardLoading() {
  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>
          <p className="text-foreground-muted">Track your progress and activity.</p>
        </div>
      </header>

      {/* Bento Grid layout matching the course-grid.tsx structure */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. Hero Card Skeleton */}
        <div className="md:col-span-2 lg:col-span-2">
          <div className="animate-pulse rounded-2xl bg-surface/40 border border-border/50 p-6 min-h-[160px] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-3 flex-1">
              <div className="h-8 bg-border/60 rounded-xl w-48" />
              <div className="h-4 bg-border/40 rounded-lg w-full max-w-md" />
            </div>
            <div className="flex items-center gap-4 bg-background/40 border border-border/40 p-4 rounded-2xl w-36 h-[88px] shrink-0" />
          </div>
        </div>

        {/* 2. Stats Card Skeleton */}
        <div>
          <div className="animate-pulse rounded-2xl bg-surface/40 border border-border/50 p-6 flex flex-col justify-center h-full min-h-[160px]">
            <div className="h-6 bg-border/60 rounded-lg w-28 mb-6" />
            <div className="space-y-5">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex justify-between items-center border-b border-border/30 pb-4 last:border-0 last:pb-0"
                >
                  <div className="h-4 bg-border/40 rounded-lg w-20" />
                  <div className="h-7 bg-border/60 rounded-lg w-12" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Course Skeletons (3 items matching CourseCard count) */}
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="animate-pulse rounded-2xl bg-surface/40 border border-border/50 p-6 flex flex-col justify-between min-h-[216px]">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-border/60 rounded-xl" />
              <div className="w-6 h-6 bg-border/40 rounded-full" />
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="h-5 bg-border/60 rounded-lg w-5/6" />
                <div className="h-5 bg-border/40 rounded-lg w-2/3" />
              </div>

              <div className="space-y-2 mt-4">
                <div className="flex justify-between">
                  <div className="h-4 bg-border/40 rounded-lg w-16" />
                  <div className="h-4 bg-border/50 rounded-lg w-8" />
                </div>
                <div className="h-1.5 w-full bg-border/30 rounded-full" />
              </div>
            </div>
          </div>
        ))}

        {/* 4. Activity Card Skeleton */}
        <div className="md:col-span-2 lg:col-span-3">
          <div className="animate-pulse rounded-2xl bg-surface/40 border border-border/50 p-6 flex flex-col justify-between min-h-[200px]">
            <div className="mb-5 space-y-2">
              <div className="h-6 bg-border/60 rounded-lg w-36" />
              <div className="h-4 bg-border/40 rounded-lg w-64" />
            </div>

            <div className="flex gap-1 flex-wrap">
              {Array.from({ length: 84 }).map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-sm bg-border/30 border border-border/10"
                />
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 mt-4">
              <div className="h-3 bg-border/30 rounded-md w-8" />
              {[1, 2, 3, 4, 5].map((v) => (
                <div key={v} className="w-3 h-3 rounded-sm bg-border/40" />
              ))}
              <div className="h-3 bg-border/30 rounded-md w-8" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
