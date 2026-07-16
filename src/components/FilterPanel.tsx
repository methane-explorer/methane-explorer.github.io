import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { CategoryMeta } from '../data/types';

interface FilterPanelProps {
  category: CategoryMeta;
  counts: Record<string, number>;
  selected: string[];
  onToggle: (option: string) => void;
}

export function FilterPanel({ category, counts, selected, onToggle }: FilterPanelProps) {
  const [open, setOpen] = useState(true);
  const selectedCount = selected.length;

  return (
    <div className="border-b border-slate-200 dark:border-slate-800">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-900"
        aria-expanded={open}
        aria-controls={`filter-${category.key}`}
      >
        <span className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${category.dotClass}`} />
          <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            {category.label}
          </span>
          {selectedCount > 0 && (
            <span className="rounded-full bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold font-bold text-white dark:bg-white dark:text-slate-900">
              {selectedCount}
            </span>
          )}
        </span>
        {open ? (
          <ChevronDown className="h-4 w-4 text-slate-400" />
        ) : (
          <ChevronRight className="h-4 w-4 text-slate-400" />
        )}
      </button>

      {open && (
        <div id={`filter-${category.key}`} className="px-4 pb-3">
          <div className="space-y-1">
            {category.options.map((option) => {
              const count = counts[option] ?? 0;
              const checked = selected.includes(option);
              const disabled = count === 0 && !checked;
              return (
                <label
                  key={option}
                  className={`flex cursor-pointer items-center justify-between rounded-md px-2 py-1.5 text-sm transition-colors ${
                    disabled
                      ? 'cursor-not-allowed opacity-40'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => onToggle(option)}
                      className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-sky-500 dark:border-slate-600 dark:bg-slate-800 dark:checked:bg-sky-500"
                    />
                    <span className="text-slate-700 dark:text-slate-300">{option}</span>
                  </span>
                  <span className="text-xs font-medium text-slate-400">{count}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
