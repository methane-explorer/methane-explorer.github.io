import { Star, GitFork, ExternalLink, Calendar, Scale, Code2 } from 'lucide-react';
import type { Repo } from '../data/types';
import { CATEGORY_MAP } from '../data/categories';

interface RepoCardProps {
  repo: Repo;
  visibleFields: Set<string>;
  onClick: () => void;
}

const PLATFORM_BADGE: Record<string, string> = {
  GitHub: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  GitLab: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  Zenodo: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function RepoCard({ repo, visibleFields, onClick }: RepoCardProps) {
  const show = (f: string) => visibleFields.has(f);

  return (
    <button
      onClick={onClick}
      className="group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-4 text-left shadow-sm transition-all hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${PLATFORM_BADGE[repo.platform]}`}>
              {repo.platform}
            </span>
          </div>
          <h3 className="mt-1.5 truncate font-bold text-slate-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
            {repo.name}
          </h3>
          <p className="truncate text-xs text-slate-400">{repo.author}</p>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-slate-300 transition-colors group-hover:text-sky-500" />
      </div>

      {/* Description */}
      <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
        {repo.description}
      </p>

      {/* Badges */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {show('resolution') && (
          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${CATEGORY_MAP.resolution.colorClass}`}>
            {repo.resolution}
          </span>
        )}
        {show('processingType') && (
          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${CATEGORY_MAP.processingType.colorClass}`}>
            {repo.processingType}
          </span>
        )}
        {show('instrument') && (
          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${CATEGORY_MAP.instrument.colorClass}`}>
            {repo.instrument}
          </span>
        )}
        {show('dataAvailability') && (
          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${CATEGORY_MAP.dataAvailability.colorClass}`}>
            {repo.dataAvailability}
          </span>
        )}
      </div>

      {/* Footer */}
      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs text-slate-400">
        {show('stars') && (
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5" /> {repo.stars}
          </span>
        )}
        {show('forks') && (
          <span className="flex items-center gap-1">
            <GitFork className="h-3.5 w-3.5" /> {repo.forks}
          </span>
        )}
        {show('license') && (
          <span className="flex items-center gap-1">
            <Scale className="h-3.5 w-3.5" /> {repo.license}
          </span>
        )}
        {show('lastUpdated') && (
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" /> {formatDate(repo.lastUpdated)}
          </span>
        )}
        {show('languages') && (
          <span className="flex items-center gap-1">
            <Code2 className="h-3.5 w-3.5" /> {repo.languages.join(', ')}
          </span>
        )}
      </div>
    </button>
  );
}
