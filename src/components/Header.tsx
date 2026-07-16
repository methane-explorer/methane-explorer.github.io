import { RefreshCw, Satellite, Database, Github } from 'lucide-react';

interface HeaderProps {
  lastSync: Date;
  syncing: boolean;
  totalRepos: number;
}

export function Header({ lastSync, syncing, totalRepos }: HeaderProps) {
  const formatted = lastSync.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="flex flex-col gap-3 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white shadow-lg shadow-sky-500/20">
            <Satellite className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
              Methane Algorithm Explorer
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Discover and compare open-source methane data processing algorithms
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
            <Database className="h-4 w-4 text-slate-400" />
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {totalRepos} repos indexed
            </span>
          </div>
          <div
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-900"
            title="Repository stats refresh automatically from the GitHub/GitLab APIs every hour"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${syncing ? 'animate-spin text-sky-500' : 'text-slate-400'}`}
            />
            <span className="text-xs text-slate-400">
              {syncing ? 'Syncing…' : 'Auto-synced:'}
            </span>
            {!syncing && (
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                {formatted}
              </span>
            )}
          </div>
          {/* <a
            href="https://github.com/methane-explorer/methane-explorer.github.io"
            target="_blank"
            rel="noopener noreferrer"
            title="View source on GitHub"
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-600 dark:hover:text-white"
          > */}
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
