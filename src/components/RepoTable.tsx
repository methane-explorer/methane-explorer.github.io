import { useMemo } from 'react';
import { ChevronUp, ChevronDown, ExternalLink } from 'lucide-react';
import type { Repo } from '../data/types';
import { CATEGORY_MAP } from '../data/categories';

interface RepoTableProps {
  repos: Repo[];
  visibleFields: Set<string>;
  sortKey: string;
  sortDir: 'asc' | 'desc';
  onSort: (key: string) => void;
  onRowClick: (repo: Repo) => void;
}

const COLUMNS = [
  { key: 'name', label: 'Repository', sortable: true },
  { key: 'platform', label: 'Platform', sortable: true },
  { key: 'description', label: 'Description', sortable: false },
  { key: 'resolution', label: 'Resolution', sortable: true },
  { key: 'processingType', label: 'Processing', sortable: true },
  { key: 'instrument', label: 'Instrument', sortable: true },
  { key: 'dataAvailability', label: 'Data', sortable: true },
  { key: 'stars', label: 'Stars', sortable: true },
  { key: 'forks', label: 'Forks', sortable: true },
  { key: 'license', label: 'License', sortable: true },
  { key: 'lastUpdated', label: 'Updated', sortable: true },
  { key: 'languages', label: 'Languages', sortable: false },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: '2-digit',
    month: 'short',
    day: 'numeric',
  });
}

function getValue(repo: Repo, key: string): string | number {
  const v = (repo as unknown as Record<string, unknown>)[key];
  if (Array.isArray(v)) return v.join(', ');
  if (v === undefined || v === null) return '';
  return v as string | number;
}

export function RepoTable({
  repos,
  visibleFields,
  sortKey,
  sortDir,
  onSort,
  onRowClick,
}: RepoTableProps) {
  const activeCols = useMemo(
    () => COLUMNS.filter((c) => c.key === 'name' || c.key === 'description' || visibleFields.has(c.key)),
    [visibleFields],
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/50">
          <tr>
            {activeCols.map((col) => (
              <th
                key={col.key}
                className={`px-3 py-2.5 font-semibold text-slate-600 dark:text-slate-300 ${
                  col.key === 'description' ? 'min-w-[200px]' : 'whitespace-nowrap'
                }`}
              >
                {col.sortable ? (
                  <button
                    onClick={() => onSort(col.key)}
                    className="flex items-center gap-1 hover:text-slate-900 dark:hover:text-white"
                  >
                    {col.label}
                    {sortKey === col.key &&
                      (sortDir === 'asc' ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      ))}
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {repos.map((repo) => (
            <tr
              key={repo.id}
              onClick={() => onRowClick(repo)}
              className="cursor-pointer transition-colors hover:bg-sky-50 dark:hover:bg-slate-800/50"
            >
              {activeCols.map((col) => {
                const val = getValue(repo, col.key);
                if (col.key === 'name') {
                  return (
                    <td key={col.key} className="px-3 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {repo.name}
                        </span>
                        <ExternalLink className="h-3 w-3 text-slate-300" />
                      </div>
                      <span className="text-xs text-slate-400">{repo.author}</span>
                    </td>
                  );
                }
                if (
                  col.key === 'resolution' ||
                  col.key === 'processingType' ||
                  col.key === 'instrument' ||
                  col.key === 'dataAvailability'
                ) {
                  const cat = CATEGORY_MAP[col.key];
                  return (
                    <td key={col.key} className="px-3 py-2.5">
                      <span className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium ${cat.colorClass}`}>
                        {String(val)}
                      </span>
                    </td>
                  );
                }
                if (col.key === 'lastUpdated') {
                  return (
                    <td key={col.key} className="whitespace-nowrap px-3 py-2.5 text-slate-500 dark:text-slate-400">
                      {formatDate(repo.lastUpdated)}
                    </td>
                  );
                }
                if (col.key === 'stars' || col.key === 'forks') {
                  return (
                    <td key={col.key} className="whitespace-nowrap px-3 py-2.5 font-medium text-slate-700 dark:text-slate-300">
                      {val as number}
                    </td>
                  );
                }
                if (col.key === 'languages') {
                  return (
                    <td key={col.key} className="whitespace-nowrap px-3 py-2.5 text-slate-500 dark:text-slate-400">
                      {repo.languages.join(', ')}
                    </td>
                  );
                }
                return (
                  <td key={col.key} className="px-3 py-2.5 text-slate-600 dark:text-slate-300">
                    {String(val)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
