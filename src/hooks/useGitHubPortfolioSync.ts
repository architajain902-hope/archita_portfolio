import { useCallback, useEffect, useState } from 'react';
import {
  CACHE_STORAGE_KEY,
  COLLABORATIVE_REPO_FULL_NAME,
  FEATURED_TRACKER_SPECS,
  GITHUB_USERNAME,
  buildDynamicProjectCards,
  buildTrackerNodesFromRepos,
  isCacheFresh,
  type CachedTrackerPayload,
  type CommitSummaryInfo,
  type DynamicProjectCardData,
  type RawGitHubRepo,
  type TrackerProjectNode,
} from '../utils/githubTracker';

export interface GitHubPortfolioSyncState {
  projects: DynamicProjectCardData[];
  trackerNodes: TrackerProjectNode[];
  syncing: boolean;
  lastSyncedAt: number | null;
  syncStatusLabel: string;
  syncLive: () => Promise<void>;
}

export function useGitHubPortfolioSync(): GitHubPortfolioSyncState {
  const [projects, setProjects] = useState<DynamicProjectCardData[]>(() =>
    buildDynamicProjectCards([], {})
  );
  const [trackerNodes, setTrackerNodes] = useState<TrackerProjectNode[]>(() =>
    buildTrackerNodesFromRepos([], {})
  );
  const [syncing, setSyncing] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [syncStatusLabel, setSyncStatusLabel] = useState<string>(
    'Initializing GitHub sync'
  );

  const fetchPortfolioData = useCallback(async (forceRefresh: boolean) => {
    let previousCache: CachedTrackerPayload | null = null;
    try {
      const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CachedTrackerPayload;
        if (
          parsed &&
          Array.isArray(parsed.projects) &&
          parsed.projects.length > 0 &&
          Array.isArray(parsed.nodes) &&
          parsed.nodes.length === FEATURED_TRACKER_SPECS.length
        ) {
          previousCache = parsed;
          if (!forceRefresh && isCacheFresh(parsed.cachedAt)) {
            setProjects(parsed.projects);
            setTrackerNodes(parsed.nodes);
            setLastSyncedAt(parsed.cachedAt);
            const liveCount = parsed.projects.filter(
              (p) => p.source === 'live'
            ).length;
            setSyncStatusLabel(
              liveCount > 0
                ? `Cached · ${liveCount} repos (10m window)`
                : 'Cached snapshot'
            );
            return;
          }
        }
      }
    } catch {
      // Ignore malformed localStorage entries
    }

    setSyncing(true);
    setSyncStatusLabel('Syncing GitHub...');

    try {
      const headers = { Accept: 'application/vnd.github+json' };

      const [userReposOutcome, collabRepoOutcome] = await Promise.allSettled([
        fetch(
          `https://api.github.com/users/${encodeURIComponent(
            GITHUB_USERNAME
          )}/repos?per_page=100&sort=updated`,
          { headers }
        ),
        fetch(
          `https://api.github.com/repos/${COLLABORATIVE_REPO_FULL_NAME}`,
          { headers }
        ),
      ]);

      const combinedRepos: RawGitHubRepo[] = [];
      let minRemainingQuota: number | null = null;

      const recordRateLimit = (res: Response) => {
        const remHeader = res.headers.get('x-ratelimit-remaining');
        if (remHeader !== null) {
          const parsedRem = Number.parseInt(remHeader, 10);
          if (!Number.isNaN(parsedRem)) {
            minRemainingQuota =
              minRemainingQuota === null
                ? parsedRem
                : Math.min(minRemainingQuota, parsedRem);
          }
        }
        if (res.status === 403 || res.status === 429) {
          minRemainingQuota = 0;
        }
      };

      if (userReposOutcome.status === 'fulfilled') {
        recordRateLimit(userReposOutcome.value);
        if (userReposOutcome.value.ok) {
          const list = (await userReposOutcome.value.json()) as RawGitHubRepo[];
          if (Array.isArray(list)) {
            for (const repo of list) {
              if (repo && repo.name && !repo.private) {
                combinedRepos.push(repo);
              }
            }
          }
        }
      }

      if (collabRepoOutcome.status === 'fulfilled') {
        recordRateLimit(collabRepoOutcome.value);
        if (collabRepoOutcome.value.ok) {
          const collabRepo =
            (await collabRepoOutcome.value.json()) as RawGitHubRepo;
          if (collabRepo && collabRepo.name && !collabRepo.private) {
            combinedRepos.push(collabRepo);
          }
        }
      }

      // Deduplicate by full_name before fetching commit summaries
      const uniqueMap = new Map<string, RawGitHubRepo>();
      for (const repo of combinedRepos) {
        const owner =
          repo.owner?.login ||
          (repo.full_name?.includes('/')
            ? repo.full_name.split('/')[0]
            : GITHUB_USERNAME);
        const fullName = repo.full_name || `${owner}/${repo.name}`;
        uniqueMap.set(fullName.toLowerCase(), {
          ...repo,
          full_name: fullName,
          owner: { login: owner },
        });
      }

      const uniqueRepos = Array.from(uniqueMap.values());
      const commitsByFullName: Record<string, CommitSummaryInfo> = {};

      // Seed any prior commit summaries from cache so quota-limited refreshes retain commit telemetry
      if (previousCache) {
        for (const p of previousCache.projects) {
          if (p.latestCommitMessage || p.commitCount > 0) {
            commitsByFullName[p.fullName.toLowerCase()] = {
              commitCount: p.commitCount,
              latestCommitMessage: p.latestCommitMessage,
            };
          }
        }
        for (const n of previousCache.nodes) {
          if (n.source === 'live') {
            commitsByFullName[n.fullName.toLowerCase()] = {
              commitCount: n.commitCount,
              latestCommitMessage: n.latestCommitMessage,
            };
          }
        }
      }

      // Respect remaining GitHub API quota to avoid avoidable 403 responses
      const trackedSet = new Set(
        FEATURED_TRACKER_SPECS.map((s) => s.fullName.toLowerCase())
      );
      const sortedForCommits = [...uniqueRepos].sort((a, b) => {
        const aTracked = trackedSet.has((a.full_name || '').toLowerCase())
          ? 0
          : 1;
        const bTracked = trackedSet.has((b.full_name || '').toLowerCase())
          ? 0
          : 1;
        return aTracked - bTracked;
      });

      const maxCommitFetches =
        minRemainingQuota === null
          ? Math.min(12, sortedForCommits.length)
          : Math.max(0, Math.min(12, minRemainingQuota, sortedForCommits.length));

      if (maxCommitFetches > 0) {
        await Promise.allSettled(
          sortedForCommits.slice(0, maxCommitFetches).map(async (repo) => {
            const fullName = repo.full_name!;
            const commitRes = await fetch(
              `https://api.github.com/repos/${fullName}/commits?per_page=30`,
              { headers }
            );
            if (!commitRes.ok) return;
            const commits = (await commitRes.json()) as Array<{
              commit?: { message?: string };
            }>;
            if (Array.isArray(commits)) {
              const rawMsg = commits[0]?.commit?.message;
              commitsByFullName[fullName.toLowerCase()] = {
                commitCount: commits.length,
                latestCommitMessage:
                  typeof rawMsg === 'string' && rawMsg.trim()
                    ? rawMsg.split('\n')[0].trim()
                    : null,
              };
            }
          })
        );
      }

      // If GitHub rate-limited both discovery requests and returned empty, keep valid prior live cache
      if (uniqueRepos.length === 0 && previousCache) {
        const prevLiveCount = previousCache.projects.filter(
          (p) => p.source === 'live'
        ).length;
        if (prevLiveCount > 0) {
          setProjects(previousCache.projects);
          setTrackerNodes(previousCache.nodes);
          setLastSyncedAt(previousCache.cachedAt);
          setSyncStatusLabel(
            `Rate-limited · cached ${prevLiveCount} repos`
          );
          return;
        }
      }

      const nowMs = Date.now();
      const nextProjects = buildDynamicProjectCards(
        uniqueRepos,
        commitsByFullName
      );
      const nextNodes = buildTrackerNodesFromRepos(
        uniqueRepos,
        commitsByFullName,
        nowMs
      );

      setProjects(nextProjects);
      setTrackerNodes(nextNodes);
      setLastSyncedAt(nowMs);

      const liveReposCount = nextProjects.filter(
        (p) => p.source === 'live'
      ).length;
      setSyncStatusLabel(
        liveReposCount > 0
          ? `Live · ${liveReposCount} repos synced`
          : 'Fallback snapshot active'
      );

      if (liveReposCount > 0) {
        try {
          const payload: CachedTrackerPayload = {
            cachedAt: nowMs,
            projects: nextProjects,
            nodes: nextNodes,
          };
          window.localStorage.setItem(
            CACHE_STORAGE_KEY,
            JSON.stringify(payload)
          );
        } catch {
          // Ignore storage quota errors
        }
      }
    } catch {
      if (previousCache) {
        setProjects(previousCache.projects);
        setTrackerNodes(previousCache.nodes);
        setLastSyncedAt(previousCache.cachedAt);
        setSyncStatusLabel('Cached snapshot (offline)');
      } else {
        setProjects(buildDynamicProjectCards([], {}));
        setTrackerNodes(buildTrackerNodesFromRepos([], {}));
        setSyncStatusLabel('Fallback snapshot active');
      }
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    void fetchPortfolioData(false);
  }, [fetchPortfolioData]);

  const syncLive = useCallback(async () => {
    await fetchPortfolioData(true);
  }, [fetchPortfolioData]);

  return {
    projects,
    trackerNodes,
    syncing,
    lastSyncedAt,
    syncStatusLabel,
    syncLive,
  };
}
