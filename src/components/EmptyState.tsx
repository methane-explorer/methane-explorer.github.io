import { SearchX } from 'lucide-react';

interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 dark:border-slate-700 dark:bg-slate-900">
      <SearchX className="h-12 w-12 text-slate-300 dark:text-slate-600" />
      <h3 className="mt-4 text-lg font-semibold text-slate-700 dark:text-slate-200">
        No repositories found
      </h3>
      <p className="mt-1 max-w-sm text-center text-sm text-slate-400">
        No repositories match your current filters or search query. Try adjusting
        your filters or clearing them all.
      </p>
      <button
        onClick={onReset}
        className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
      >
        Clear all filters
      </button>
    </div>
  );
}
