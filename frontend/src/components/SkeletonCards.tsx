export function SkeletonCards({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="glass-card animate-pulse p-6"
        >
          <div className="h-5 w-2/5 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="mt-4 space-y-2.5">
            <div className="h-3.5 w-full rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3.5 w-5/6 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-3.5 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
