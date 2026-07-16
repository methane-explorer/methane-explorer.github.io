import { useState, useRef, useEffect } from 'react';
import { Settings2, Check } from 'lucide-react';

interface CustomizeColumnsProps {
  visibleFields: Set<string>;
  onToggle: (field: string) => void;
}

const FIELDS = [
  { key: 'resolution', label: 'Resolution' },
  { key: 'processingType', label: 'Processing Type' },
  { key: 'instrument', label: 'Instrument' },
  { key: 'dataAvailability', label: 'Data Availability' },
  { key: 'stars', label: 'Stars' },
  { key: 'forks', label: 'Forks' },
  { key: 'license', label: 'License' },
  { key: 'lastUpdated', label: 'Last Updated' },
  { key: 'languages', label: 'Languages' },
];

export function CustomizeColumns({ visibleFields, onToggle }: CustomizeColumnsProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Customize visible fields"
      >
        <Settings2 className="h-4 w-4" />
        <span className="hidden sm:inline">Customize Fields</span>
      </button>

      {open && (
        <div className="absolute right-0 z-20 mt-1 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <p className="px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Toggle Fields
          </p>
          <div className="mt-1 space-y-0.5">
            {FIELDS.map((field) => {
              const checked = visibleFields.has(field.key);
              return (
                <button
                  key={field.key}
                  onClick={() => onToggle(field.key)}
                  className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {field.label}
                  {checked && <Check className="h-4 w-4 text-sky-500" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
