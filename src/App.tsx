import { useState, useMemo, useCallback, useEffect } from 'react';
import {
  Search,
  LayoutGrid,
  Table2,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { REPOS } from './data/repos';
import {
  CATEGORIES,
} from './data/categories';
import type { Repo, CategoryKey } from './data/types';
import { useLiveSync } from './hooks/useLiveSync';
import { Header } from './components/Header';
import { FilterPanel } from './components/FilterPanel';
import { SummaryStats } from './components/SummaryStats';
import { RepoCard } from './components/RepoCard';
import { RepoTable } from './components/RepoTable';
import { RepoDetail } from './components/RepoDetail';
import { FilterChips } from './components/FilterChips';
import { CustomizeColumns } from './components/CustomizeColumns';
import { CardSkeleton } from './components/CardSkeleton';
import { EmptyState } from './components/EmptyState';
import { Footer } from './components/Footer';

type ViewMode = 'card' | 'table';
type SortDir = 'asc' | 'desc';

const DEFAULT_FIELDS = new Set([
  'resolution',
  'processingType',
  'instrument',
  'dataAvailability',
  'stars',
  'forks',
  'license',
  'lastUpdated',
  'languages',
]);

function getSortValue(repo: Repo, key: string): string | number {
  const v = (repo as unknown as Record<string, unknown>)[key];
  if (Array.isArray(v)) return v.join(', ');
  if (v === undefined || v === null) return '';
  return v as string | number;
}

function computeRelated(repo: Repo, all: Repo[]): Repo[] {
  const scored = all
    .filter((r) => r.id !== repo.id)
    .map((r) => {
      let score = 0;
      if (r.instrument === repo.instrument) score += 3;
      if (r.processingType === repo.processingType) score += 2;
      if (r.resolution === repo.resolution) score += 1;
      if (r.dataAvailability === repo.dataAvailability) score += 1;
      const sharedKeywords = r.keywords.filter((k) => repo.keywords.includes(k));
      score += sharedKeywords.length * 0.5;
      return { repo: r, score };
    })
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, 4).map((s) => s.repo);
}

export default function App() {
  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState<Partial<Record<CategoryKey, string[]>>>({});
  const [viewMode, setViewMode] = useState<ViewMode>('card');
  const [visibleFields, setVisibleFields] = useState<Set<string>>(DEFAULT_FIELDS);
  const [sortKey, setSortKey] = useState<string>('stars');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [selectedRepo, setSelectedRepo] = useState<Repo | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Live repository stats, refreshed automatically from GitHub/GitLab APIs
  const { live, lastSync, syncing } = useLiveSync(REPOS);
  const repos = useMemo(
    () => REPOS.map((r) => (live[r.id] ? { ...r, ...live[r.id] } : r)),
    [live],
  );

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  // Compute counts per category across all repos
  const allCounts = useMemo(() => {
    const counts: Record<CategoryKey, Record<string, number>> = {
      resolution: {},
      processingType: {},
      instrument: {},
      dataAvailability: {},
    };
    for (const r of REPOS) {
      counts.resolution[r.resolution] = (counts.resolution[r.resolution] ?? 0) + 1;
      counts.processingType[r.processingType] = (counts.processingType[r.processingType] ?? 0) + 1;
      counts.instrument[r.instrument] = (counts.instrument[r.instrument] ?? 0) + 1;
      counts.dataAvailability[r.dataAvailability] = (counts.dataAvailability[r.dataAvailability] ?? 0) + 1;
    }
    return counts;
  }, []);

  // Filter repos
  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return repos.filter((repo) => {
      // Search
      if (q) {
        const haystack = [
          repo.name,
          repo.description,
          repo.author,
          ...repo.keywords,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      // Filters: AND across categories, OR within
      for (const cat of CATEGORIES) {
        const selected = activeFilters[cat.key];
        if (selected && selected.length > 0) {
          const val = (repo as unknown as Record<string, string>)[cat.key];
          if (!selected.includes(val)) return false;
        }
      }
      return true;
    });
  }, [repos, search, activeFilters]);

  // Sort
  const sortedRepos = useMemo(() => {
    const arr = [...filteredRepos];
    arr.sort((a, b) => {
      const av = getSortValue(a, sortKey);
      const bv = getSortValue(b, sortKey);
      let cmp: number;
      if (typeof av === 'number' && typeof bv === 'number') {
        cmp = av - bv;
      } else {
        cmp = String(av).localeCompare(String(bv));
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return arr;
  }, [filteredRepos, sortKey, sortDir]);

  const handleToggleFilter = useCallback((cat: CategoryKey, option: string) => {
    setActiveFilters((prev) => {
      const current = prev[cat] ?? [];
      const next = current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option];
      return { ...prev, [cat]: next };
    });
  }, []);

  const handleRemoveFilter = useCallback((cat: CategoryKey, option: string) => {
    setActiveFilters((prev) => ({
      ...prev,
      [cat]: (prev[cat] ?? []).filter((o) => o !== option),
    }));
  }, []);

  const handleClearAll = useCallback(() => {
    setActiveFilters({});
    setSearch('');
  }, []);

  const handleToggleField = useCallback((field: string) => {
    setVisibleFields((prev) => {
      const next = new Set(prev);
      if (next.has(field)) next.delete(field);
      else next.add(field);
      return next;
    });
  }, []);

  const handleSort = useCallback((key: string) => {
    setSortKey((prev) => {
      if (prev === key) {
        setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
        return prev;
      }
      setSortDir('asc');
      return key;
    });
  }, []);

  const handleSelectRepo = useCallback((repo: Repo) => {
    setSelectedRepo(repo);
  }, []);

  const relatedRepos = useMemo(() => {
    if (!selectedRepo) return [];
    return computeRelated(selectedRepo, repos);
  }, [selectedRepo, repos]);

  const totalActiveFilters = Object.values(activeFilters).reduce(
    (sum, vals) => sum + (vals?.length ?? 0),
    0,
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Header lastSync={lastSync} syncing={syncing} totalRepos={REPOS.length} />

      <div className="mx-auto flex max-w-[1600px]">
        {/* Sidebar overlay (mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-slate-900/50 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <aside
          className={`fixed left-0 top-[89px] z-30 h-[calc(100vh-89px)] w-72 shrink-0 overflow-y-auto border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 lg:sticky lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
          aria-label="Filter sidebar"
        >
          <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
            <h2 className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-200">
              <SlidersHorizontal className="h-4 w-4" /> Filters
              {totalActiveFilters > 0 && (
                <span className="rounded-full bg-sky-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {totalActiveFilters}
                </span>
              )}
            </h2>
            <button
              className="rounded p-1 text-slate-400 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close filters"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {CATEGORIES.map((cat) => (
            <FilterPanel
              key={cat.key}
              category={cat}
              counts={allCounts[cat.key]}
              selected={activeFilters[cat.key] ?? []}
              onToggle={(option) => handleToggleFilter(cat.key, option)}
            />
          ))}

          <div className="p-4">
            <button
              onClick={handleClearAll}
              className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              Clear all filters
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6">
          {/* Mobile filter toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="mb-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
            {totalActiveFilters > 0 && (
              <span className="rounded-full bg-sky-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                {totalActiveFilters}
              </span>
            )}
          </button>

          {/* Summary stats */}
          <SummaryStats repos={sortedRepos} totalRepos={REPOS.length} />

          {/* Search + view controls */}
          <div className="mt-5 flex flex-col gap-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Search */}
              <div className="relative flex-1 sm:max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search repos, descriptions, authors, keywords…"
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-9 text-sm text-slate-700 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  aria-label="Search repositories"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* View toggle + customize */}
              <div className="flex items-center gap-2">
                <CustomizeColumns visibleFields={visibleFields} onToggle={handleToggleField} />
                <div className="flex rounded-lg border border-slate-200 bg-white p-0.5 dark:border-slate-700 dark:bg-slate-900">
                  <button
                    onClick={() => setViewMode('card')}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      viewMode === 'card'
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                    aria-label="Card view"
                    aria-pressed={viewMode === 'card'}
                  >
                    <LayoutGrid className="h-4 w-4" />
                    <span className="hidden sm:inline">Cards</span>
                  </button>
                  <button
                    onClick={() => setViewMode('table')}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                      viewMode === 'table'
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                        : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                    }`}
                    aria-label="Table view"
                    aria-pressed={viewMode === 'table'}
                  >
                    <Table2 className="h-4 w-4" />
                    <span className="hidden sm:inline">Table</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Active filter chips + result count */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <FilterChips
                activeFilters={activeFilters}
                onRemove={handleRemoveFilter}
                onClearAll={handleClearAll}
              />
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing <span className="font-semibold text-slate-700 dark:text-slate-200">{sortedRepos.length}</span> of{' '}
                {REPOS.length} repositories
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="mt-4">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <CardSkeleton key={i} />
                ))}
              </div>
            ) : sortedRepos.length === 0 ? (
              <EmptyState onReset={handleClearAll} />
            ) : viewMode === 'card' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {sortedRepos.map((repo) => (
                  <RepoCard
                    key={repo.id}
                    repo={repo}
                    visibleFields={visibleFields}
                    onClick={() => handleSelectRepo(repo)}
                  />
                ))}
              </div>
            ) : (
              <RepoTable
                repos={sortedRepos}
                visibleFields={visibleFields}
                sortKey={sortKey}
                sortDir={sortDir}
                onSort={handleSort}
                onRowClick={handleSelectRepo}
              />
            )}
          </div>
        </main>
      </div>

      <Footer />

      {/* Detail panel */}
      <RepoDetail
        repo={selectedRepo}
        related={relatedRepos}
        onClose={() => setSelectedRepo(null)}
        onSelectRelated={handleSelectRepo}
      />
    </div>
  );
}
