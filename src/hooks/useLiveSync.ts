import { useEffect, useRef, useState } from 'react';
import type { Repo } from '../data/types';

export type LivePatch = Partial<Pick<Repo, 'stars' | 'forks' | 'lastUpdated'>>;

// Refresh hourly: one pass makes ~25 anonymous GitHub API requests, and the
// unauthenticated limit is 60/hour per client IP.
const REFRESH_INTERVAL_MS = 60 * 60 * 1000;

function isoDate(value: unknown): string | undefined {
  const s = String(value ?? '');
  return /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(0, 10) : undefined;
}

async function fetchGitHub(owner: string, repo: string): Promise<LivePatch | null> {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
  if (!res.ok) return null; // rate-limited or unavailable: keep bundled values
  const j = await res.json();
  return {
    stars: Number(j.stargazers_count ?? 0),
    forks: Number(j.forks_count ?? 0),
    lastUpdated: isoDate(j.pushed_at),
  };
}

async function fetchGitLab(host: string, projectPath: string): Promise<LivePatch | null> {
  const res = await fetch(`https://${host}/api/v4/projects/${encodeURIComponent(projectPath)}`);
  if (!res.ok) return null;
  const j = await res.json();
  return {
    stars: Number(j.star_count ?? 0),
    forks: Number(j.forks_count ?? 0),
    lastUpdated: isoDate(j.last_activity_at),
  };
}

function fetchLiveFor(repo: Repo): Promise<LivePatch | null> {
  const gh = repo.url.match(/^https:\/\/github\.com\/([^/]+)\/([^/]+?)\/?$/);
  if (gh) return fetchGitHub(gh[1], gh[2]);
  const gl = repo.url.match(/^https:\/\/(git\.wur\.nl|gitlab\.com)\/(.+?)\/?$/);
  if (gl) return fetchGitLab(gl[1], gl[2]);
  return Promise.resolve(null); // Zenodo etc.: static entries
}

/**
 * Automatically refreshes repository stats (stars, forks, last push) from the
 * GitHub/GitLab APIs on mount and then hourly. Entries whose fetch fails keep
 * their bundled values, so the portal degrades gracefully offline.
 */
export function useLiveSync(repos: Repo[]): {
  live: Record<string, LivePatch>;
  lastSync: Date;
  syncing: boolean;
} {
  const [live, setLive] = useState<Record<string, LivePatch>>({});
  const [lastSync, setLastSync] = useState<Date>(new Date());
  const [syncing, setSyncing] = useState(false);
  const inFlight = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const sync = async () => {
      if (inFlight.current) return;
      inFlight.current = true;
      setSyncing(true);
      const results = await Promise.allSettled(repos.map((r) => fetchLiveFor(r)));
      if (!cancelled) {
        const next: Record<string, LivePatch> = {};
        results.forEach((res, i) => {
          if (res.status === 'fulfilled' && res.value) {
            const patch: LivePatch = { stars: res.value.stars, forks: res.value.forks };
            if (res.value.lastUpdated) patch.lastUpdated = res.value.lastUpdated;
            next[repos[i].id] = patch;
          }
        });
        setLive((prev) => ({ ...prev, ...next }));
        setLastSync(new Date());
        setSyncing(false);
      }
      inFlight.current = false;
    };

    void sync();
    const timer = setInterval(() => void sync(), REFRESH_INTERVAL_MS);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
    // repos is a module-level constant; this effect intentionally runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { live, lastSync, syncing };
}
