import { useEffect } from 'react';
import {
  X,
  Star,
  ExternalLink,
  FileText,
  BookOpen,
  Package,
  Link2,
  Database,
  Scale,
  Code2,
  Calendar,
  FlaskConical,
  Quote,
} from 'lucide-react';
import type { Repo } from '../data/types';
import { CATEGORY_MAP } from '../data/categories';

interface RepoDetailProps {
  repo: Repo | null;
  related: Repo[];
  onClose: () => void;
  onSelectRelated: (repo: Repo) => void;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function RepoDetail({ repo, related, onClose, onSelectRelated }: RepoDetailProps) {
  useEffect(() => {
    if (!repo) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [repo, onClose]);

  if (!repo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${repo.name} details`}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col overflow-y-auto bg-white shadow-2xl dark:bg-slate-950"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {repo.platform}
              </span>
              {repo.doi && (
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                  DOI
                </span>
              )}
            </div>
            <h2 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
              {repo.name}
            </h2>
            <p className="text-sm text-slate-400">by {repo.author}</p>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Close detail panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 px-6 py-5">
          {/* Links */}
          <div className="flex flex-wrap gap-2">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Repository
            </a>
            {repo.paperUrl && (
              <a
                href={repo.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <BookOpen className="h-3.5 w-3.5" /> Paper
              </a>
            )}
            {repo.datasetUrl && (
              <a
                href={repo.datasetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Database className="h-3.5 w-3.5" /> Dataset
              </a>
            )}
          </div>

          {/* Description */}
          <section className="mt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <FileText className="h-3.5 w-3.5" /> Description
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {repo.description}
            </p>
          </section>

          {/* Category tags */}
          <section className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Categorization
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {Object.entries(CATEGORY_MAP).map(([key, cat]) => {
                const val = (repo as unknown as Record<string, string>)[key];
                return (
                  <span key={key} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${cat.colorClass}`}>
                    {val}
                  </span>
                );
              })}
            </div>
          </section>

          {/* Methodology */}
          <section className="mt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <FlaskConical className="h-3.5 w-3.5" /> Algorithm Methodology
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {repo.methodology}
            </p>
          </section>

          {/* README preview */}
          <section className="mt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <FileText className="h-3.5 w-3.5" /> README Preview
            </h3>
            <pre className="mt-2 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              {repo.readme}
            </pre>
          </section>

          {/* Metadata grid */}
          <section className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Code2 className="h-3.5 w-3.5" /> Languages
              </h3>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                {repo.languages.join(', ')}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Scale className="h-3.5 w-3.5" /> License
              </h3>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{repo.license}</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Star className="h-3.5 w-3.5" /> Stars / Forks
              </h3>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                {repo.stars} stars, {repo.forks} forks
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-800">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                <Calendar className="h-3.5 w-3.5" /> Last Updated
              </h3>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                {formatDate(repo.lastUpdated)}
              </p>
            </div>
          </section>

          {/* Dependencies */}
          <section className="mt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <Package className="h-3.5 w-3.5" /> Dependencies
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {repo.dependencies.map((dep) => (
                <span key={dep} className="rounded-md bg-slate-100 px-2 py-1 text-xs font-mono text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {dep}
                </span>
              ))}
            </div>
          </section>

          {/* Citation */}
          <section className="mt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              <Quote className="h-3.5 w-3.5" /> Citation
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {repo.citation}
            </p>
            {repo.doi && (
              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                <Link2 className="h-3.5 w-3.5" /> DOI: {repo.doi}
              </p>
            )}
          </section>

          {/* Related */}
          {related.length > 0 && (
            <section className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Related Repositories
              </h3>
              <div className="mt-2 space-y-2">
                {related.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => onSelectRelated(r)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200 p-3 text-left transition-colors hover:border-sky-300 hover:bg-sky-50 dark:border-slate-800 dark:hover:border-sky-700 dark:hover:bg-slate-800/50"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                        {r.name}
                      </p>
                      <p className="truncate text-xs text-slate-400">
                        {r.author} — {r.instrument}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <span className="rounded-full border px-2 py-0.5 text-[10px] font-medium bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800">
                        {r.processingType}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-300" />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
