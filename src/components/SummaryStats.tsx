import { useMemo } from 'react';
import { Cpu, Layers, Database, GitBranch } from 'lucide-react';
import type { Repo } from '../data/types';

interface SummaryStatsProps {
  repos: Repo[];
  totalRepos: number;
}

export function SummaryStats({ repos, totalRepos }: SummaryStatsProps) {
  const stats = useMemo(() => {
    const platformCounts: Record<string, number> = {};
    const instrumentCounts: Record<string, number> = {};
    const processingCounts: Record<string, number> = {};

    for (const r of repos) {
      platformCounts[r.platform] = (platformCounts[r.platform] ?? 0) + 1;
      instrumentCounts[r.instrument] = (instrumentCounts[r.instrument] ?? 0) + 1;
      processingCounts[r.processingType] = (processingCounts[r.processingType] ?? 0) + 1;
    }

    const topInstrument = Object.entries(instrumentCounts).sort(
      (a, b) => b[1] - a[1],
    )[0];
    const topProcessing = Object.entries(processingCounts).sort(
      (a, b) => b[1] - a[1],
    )[0];

    return {
      platformCounts,
      instrumentCounts,
      processingCounts,
      topInstrument,
      topProcessing,
    };
  }, [repos]);

  const platformColors: Record<string, string> = {
    GitHub: 'bg-slate-700 dark:bg-slate-300',
    GitLab: 'bg-orange-500',
    Zenodo: 'bg-sky-500',
  };

  const platformMax = Math.max(...Object.values(stats.platformCounts), 1);
  const instrumentMax = Math.max(...Object.values(stats.instrumentCounts), 1);
  const processingMax = Math.max(...Object.values(stats.processingCounts), 1);

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {/* Total repos */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-slate-400">
          <Database className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-wide">Repositories</span>
        </div>
        <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
          {repos.length}
          <span className="ml-1 text-sm font-normal text-slate-400">/ {totalRepos}</span>
        </p>
      </div>

      {/* Platform breakdown */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-slate-400">
          <GitBranch className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-wide">By Platform</span>
        </div>
        <div className="mt-2 space-y-1.5">
          {Object.entries(stats.platformCounts).map(([platform, count]) => (
            <div key={platform} className="flex items-center gap-2">
              <span className="w-16 shrink-0 text-xs text-slate-500 dark:text-slate-400">
                {platform}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${platformColors[platform] ?? 'bg-slate-400'}`}
                  style={{ width: `${(count / platformMax) * 100}%` }}
                />
              </div>
              <span className="w-5 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">
                {count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Top instrument */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-slate-400">
          <Cpu className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-wide">Top Instrument</span>
        </div>
        <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
          {stats.topInstrument?.[0] ?? '—'}
        </p>
        <div className="mt-2 space-y-1">
          {Object.entries(stats.instrumentCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([inst, count]) => (
              <div key={inst} className="flex items-center gap-2">
                <span className="w-28 shrink-0 truncate text-xs text-slate-500 dark:text-slate-400">
                  {inst}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-amber-500 transition-all duration-500"
                    style={{ width: `${(count / instrumentMax) * 100}%` }}
                  />
                </div>
                <span className="w-5 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {count}
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* Top processing type */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-slate-400">
          <Layers className="h-4 w-4" />
          <span className="text-xs font-medium uppercase tracking-wide">Top Processing</span>
        </div>
        <p className="mt-2 text-sm font-bold text-slate-900 dark:text-white">
          {stats.topProcessing?.[0] ?? '—'}
        </p>
        <div className="mt-2 space-y-1">
          {Object.entries(stats.processingCounts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([proc, count]) => (
              <div key={proc} className="flex items-center gap-2">
                <span className="w-28 shrink-0 truncate text-xs text-slate-500 dark:text-slate-400">
                  {proc}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${(count / processingMax) * 100}%` }}
                  />
                </div>
                <span className="w-5 text-right text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {count}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
