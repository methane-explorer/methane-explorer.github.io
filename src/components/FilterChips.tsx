import { X } from 'lucide-react';
import type { CategoryKey } from '../data/types';
import { CATEGORY_MAP } from '../data/categories';

interface FilterChipsProps {
  activeFilters: Partial<Record<CategoryKey, string[]>>;
  onRemove: (category: CategoryKey, option: string) => void;
  onClearAll: () => void;
}

export function FilterChips({ activeFilters, onRemove, onClearAll }: FilterChipsProps) {
  const entries = Object.entries(activeFilters).filter(
    ([, vals]) => vals && vals.length > 0,
  ) as [CategoryKey, string[]][];

  if (entries.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {entries.map(([cat, vals]) =>
        vals.map((option) => {
          const meta = CATEGORY_MAP[cat];
          return (
            <span
              key={`${cat}-${option}`}
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${meta.chipBgClass} ${meta.chipTextClass}`}
            >
              <span className="opacity-60">{meta.label}:</span>
              {option}
              <button
                onClick={() => onRemove(cat, option)}
                className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-black/10 dark:hover:bg-white/10"
                aria-label={`Remove ${option} filter`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          );
        }),
      )}
      <button
        onClick={onClearAll}
        className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
      >
        Clear All
      </button>
    </div>
  );
}
