export function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-2">
        <div className="h-4 w-16 rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="mt-2 h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-1 h-3 w-1/3 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 space-y-1.5">
        <div className="h-3 w-full rounded bg-slate-100 dark:bg-slate-800/50" />
        <div className="h-3 w-5/6 rounded bg-slate-100 dark:bg-slate-800/50" />
        <div className="h-3 w-2/3 rounded bg-slate-100 dark:bg-slate-800/50" />
      </div>
      <div className="mt-3 flex gap-1.5">
        <div className="h-5 w-20 rounded-full bg-slate-100 dark:bg-slate-800/50" />
        <div className="h-5 w-24 rounded-full bg-slate-100 dark:bg-slate-800/50" />
      </div>
      <div className="mt-3 flex gap-4">
        <div className="h-3 w-10 rounded bg-slate-100 dark:bg-slate-800/50" />
        <div className="h-3 w-10 rounded bg-slate-100 dark:bg-slate-800/50" />
        <div className="h-3 w-12 rounded bg-slate-100 dark:bg-slate-800/50" />
      </div>
    </div>
  );
}
