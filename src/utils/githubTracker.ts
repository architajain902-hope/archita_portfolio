export const GITHUB_USERNAME = 'architajain902-hope';
export const COLLABORATIVE_REPO_OWNER = 'PurabTomar';
export const COLLABORATIVE_REPO_NAME = 'stale-detector';
export const COLLABORATIVE_REPO_FULL_NAME = 'PurabTomar/stale-detector';

export const CACHE_STORAGE_KEY = 'archita_github_portfolio_v3';
export const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
export const ACTIVE_WINDOW_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
export const RECENT_14D_MS = 14 * 24 * 60 * 60 * 1000;
export const RECENT_60D_MS = 60 * 24 * 60 * 60 * 1000;

export interface RawGitHubRepo {
  id?: number;
  name: string;
  full_name?: string;
  owner?: { login?: string };
  html_url?: string;
  homepage?: string | null;
  description?: string | null;
  language?: string | null;
  topics?: string[];
  pushed_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
  stargazers_count?: number;
  forks_count?: number;
  open_issues_count?: number;
  default_branch?: string;
  fork?: boolean;
  archived?: boolean;
  private?: boolean;
}

export type ProgressMethod = 'auto' | 'topic' | 'fallback';

export interface TrackerProjectNode {
  key: string;
  owner: string;
  repoName: string;
  fullName: string;
  displayName: string;
  description: string;
  language: string;
  progress: number;
  progressMethod: ProgressMethod;
  commitCount: number;
  homepageUrl: string | null;
  isActive: boolean;
  pushedAt: string | null;
  latestCommitMessage: string;
  htmlUrl: string;
  source: 'live' | 'fallback';
  defaultPosition: { xPct: number; yPct: number };
}

export interface DynamicProjectCardData {
  id: string;
  name: string;
  fullName: string;
  owner: string;
  isCollaborative: boolean;
  isFork: boolean;
  status: 'Shipped' | 'In Development';
  year: string;
  techBadges: string[];
  description: string;
  achievementBadge?: string | null;
  roleNote?: string | null;
  highlights: [string, string, string];
  homepageUrl: string | null;
  htmlUrl: string;
  language: string;
  topics: string[];
  stargazersCount: number;
  forksCount: number;
  openIssuesCount: number;
  defaultBranch: string;
  pushedAt: string | null;
  latestCommitMessage: string | null;
  commitCount: number;
  source: 'live' | 'fallback';
}

export interface CachedTrackerPayload {
  cachedAt: number;
  projects: DynamicProjectCardData[];
  nodes: TrackerProjectNode[];
}

export interface TrackedRepoSpec {
  key: string;
  owner: string;
  repoName: string;
  fullName: string;
  displayName: string;
  description: string;
  language: string;
  defaultProgress: number;
  latestCommitMessage: string;
  defaultPosition: { xPct: number; yPct: number };
}

export const FEATURED_TRACKER_SPECS: TrackedRepoSpec[] = [
  {
    key: 'earthjukebox',
    owner: 'architajain902-hope',
    repoName: 'Earth-Jukebox',
    fullName: 'architajain902-hope/Earth-Jukebox',
    displayName: 'Earth-Jukebox',
    description:
      'Interactive global ambient soundscape & Earth-data audio explorer mapping regional streams to coordinates.',
    language: 'TypeScript',
    defaultProgress: 78,
    latestCommitMessage:
      'feat: map regional ambient audio channels to interactive globe nodes',
    defaultPosition: { xPct: 20, yPct: 30 },
  },
  {
    key: 'neonorbit',
    owner: 'architajain902-hope',
    repoName: 'neon-orbit',
    fullName: 'architajain902-hope/neon-orbit',
    displayName: 'neon-orbit',
    description:
      'Space-themed interactive web experience with neon orbital visuals and responsive motion.',
    language: 'CSS',
    defaultProgress: 65,
    latestCommitMessage:
      'refactor: smooth orbital glow styling and interactive section pacing',
    defaultPosition: { xPct: 50, yPct: 22 },
  },
  {
    key: 'studytrack',
    owner: 'architajain902-hope',
    repoName: 'study-track',
    fullName: 'architajain902-hope/study-track',
    displayName: 'study-track',
    description:
      'Academic planner and cognitive load tracker built with React & Supabase to prevent exam-week burnout.',
    language: 'JavaScript',
    defaultProgress: 92,
    latestCommitMessage:
      'feat: add weighted cognitive load capacity meter for daily sprints',
    defaultPosition: { xPct: 80, yPct: 32 },
  },
  {
    key: 'angrybird',
    owner: 'architajain902-hope',
    repoName: 'Angry-Bird12',
    fullName: 'architajain902-hope/Angry-Bird12',
    displayName: 'Angry-Bird12',
    description:
      '2D projectile physics sandbox implementing impulse-based collisions, trajectory arcs, and destructible blocks.',
    language: 'JavaScript',
    defaultProgress: 72,
    latestCommitMessage:
      'fix: stabilize rigid-body restitution on stacked obstacles',
    defaultPosition: { xPct: 33, yPct: 70 },
  },
  {
    key: 'staledetector',
    owner: COLLABORATIVE_REPO_OWNER,
    repoName: COLLABORATIVE_REPO_NAME,
    fullName: COLLABORATIVE_REPO_FULL_NAME,
    displayName: 'stale-detector',
    description:
      'AI-powered information reliability tool evaluating content freshness, inactive branches, and outdated technical answers.',
    language: 'TypeScript',
    defaultProgress: 84,
    latestCommitMessage:
      'chore: add commit freshness threshold checks and clean summary output',
    defaultPosition: { xPct: 68, yPct: 70 },
  },
];

export interface RepoEnrichment {
  achievementBadge: string | null;
  roleNote: string | null;
}

export function getRepoEnrichment(repoName: string): RepoEnrichment {
  const slug = normalizeRepoSlug(repoName);
  if (slug === 'studytrack') {
    return {
      achievementBadge: '3rd Place Winner — Build With AI Workshop',
      roleNote: null,
    };
  }
  if (slug === 'earthjukebox' || slug === 'earthinformationjukebox') {
    return {
      achievementBadge: '7th Place — NASA Space Apps Challenge (Bhopal)',
      roleNote: null,
    };
  }
  if (slug === 'staledetector') {
    return {
      achievementBadge: null,
      roleNote:
        'AI-powered information reliability tool evaluating content freshness',
    };
  }
  return {
    achievementBadge: null,
    roleNote: null,
  };
}

export interface CommitSummaryInfo {
  commitCount: number;
  latestCommitMessage: string | null;
}

export function normalizeRepoSlug(name: string): string {
  return name.toLowerCase().replace(/[\s_-]+/g, '');
}

export function normalizeHomepageUrl(
  raw: string | null | undefined
): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return null;
}

export function parseProgressTopicOverride(
  topics: string[] | undefined
): number | null {
  if (!Array.isArray(topics)) {
    return null;
  }

  for (const topic of topics) {
    const match = /^progress-(\d{1,3})$/i.exec(topic.trim());
    if (match) {
      const value = Number.parseInt(match[1], 10);
      if (!Number.isNaN(value)) {
        return Math.max(0, Math.min(100, value));
      }
    }
  }

  return null;
}

export function parseProgressFromTopics(
  topics: string[] | undefined,
  fallbackProgress: number
): number {
  const override = parseProgressTopicOverride(topics);
  return override !== null ? override : fallbackProgress;
}

export interface AutoProgressInput {
  description?: string | null;
  commitCount: number;
  homepage?: string | null;
  pushedAt?: string | null;
  topics?: string[];
  nowMs?: number;
}

export function calculateAutoProgress({
  description,
  commitCount,
  homepage,
  pushedAt,
  topics,
  nowMs = Date.now(),
}: AutoProgressInput): { progress: number; method: 'auto' | 'topic' } {
  const topicOverride = parseProgressTopicOverride(topics);
  if (topicOverride !== null) {
    return { progress: topicOverride, method: 'topic' };
  }

  const descriptionScore =
    description && description.trim().length > 0 ? 20 : 10;
  const safeCommits = Math.max(
    0,
    Number.isFinite(commitCount) ? commitCount : 0
  );
  const commitScore = Math.min(40, safeCommits * 2);
  const homepageScore = homepage && homepage.trim().length > 0 ? 20 : 0;

  let recencyScore = 0;
  if (pushedAt) {
    const pushedMs = Date.parse(pushedAt);
    if (!Number.isNaN(pushedMs)) {
      const diff = nowMs - pushedMs;
      if (diff >= 0 && diff <= RECENT_14D_MS) {
        recencyScore = 20;
      } else if (diff >= 0 && diff <= RECENT_60D_MS) {
        recencyScore = 10;
      }
    }
  }

  const total = Math.max(
    0,
    Math.min(100, descriptionScore + commitScore + homepageScore + recencyScore)
  );
  return { progress: total, method: 'auto' };
}

export function isRecentlyActive(
  pushedAt: string | null | undefined,
  nowMs: number = Date.now()
): boolean {
  if (!pushedAt) return false;
  const pushedMs = Date.parse(pushedAt);
  if (Number.isNaN(pushedMs)) return false;
  const diff = nowMs - pushedMs;
  return diff >= 0 && diff <= ACTIVE_WINDOW_MS;
}

export function isCacheFresh(
  cachedAt: number,
  nowMs: number = Date.now()
): boolean {
  if (!Number.isFinite(cachedAt)) return false;
  const age = nowMs - cachedAt;
  return age >= 0 && age < CACHE_TTL_MS;
}

export function clampNodePosition(
  xPct: number,
  yPct: number
): { xPct: number; yPct: number } {
  return {
    xPct: Math.max(10, Math.min(90, Math.round(xPct * 10) / 10)),
    yPct: Math.max(14, Math.min(86, Math.round(yPct * 10) / 10)),
  };
}

export function extractVisibleTopics(topics: string[] | undefined): string[] {
  if (!Array.isArray(topics)) return [];
  return topics
    .map((t) => t.trim())
    .filter((t) => t.length > 0 && !/^progress-\d{1,3}$/i.test(t));
}

export function deriveTechBadges(
  language: string | null | undefined,
  topics: string[] | undefined
): string[] {
  const result: string[] = [];
  const seen = new Set<string>();

  const addBadge = (val: string) => {
    const clean = val.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      result.push(clean);
    }
  };

  if (language) {
    addBadge(language);
  }
  for (const topic of extractVisibleTopics(topics)) {
    addBadge(topic);
    if (result.length >= 5) break;
  }

  return result.length > 0 ? result : ['GitHub'];
}

export function extractRepoYear(
  pushedAt: string | null | undefined,
  createdAt: string | null | undefined
): string {
  const candidate = pushedAt || createdAt;
  if (!candidate) return '2026';
  const parsed = Date.parse(candidate);
  if (Number.isNaN(parsed)) return '2026';
  return String(new Date(parsed).getUTCFullYear());
}

export function deriveProjectHighlights(
  repo: RawGitHubRepo,
  commitInfo?: CommitSummaryInfo | null
): [string, string, string] {
  const language = repo.language?.trim() || 'Open-source';
  const visibleTopics = extractVisibleTopics(repo.topics);
  const owner =
    repo.owner?.login ||
    (repo.full_name?.includes('/') ? repo.full_name.split('/')[0] : GITHUB_USERNAME);
  const homepageUrl = normalizeHomepageUrl(repo.homepage);
  const defaultBranch = repo.default_branch?.trim() || 'main';
  const stars = repo.stargazers_count ?? 0;
  const forks = repo.forks_count ?? 0;
  const issues = repo.open_issues_count ?? 0;

  const bullet1 =
    visibleTopics.length > 0
      ? `Built with ${language} covering ${visibleTopics.slice(0, 3).join(', ')}`
      : `Implemented in ${language} on the '${defaultBranch}' branch`;

  let bullet2: string;
  if (commitInfo?.latestCommitMessage) {
    const countSuffix =
      commitInfo.commitCount > 1
        ? ` (${commitInfo.commitCount} recent commits synced)`
        : '';
    bullet2 = `Latest commit: "${commitInfo.latestCommitMessage}"${countSuffix}`;
  } else if (repo.pushed_at) {
    bullet2 = `Latest repository push synced on ${formatPushedTimestamp(repo.pushed_at)}`;
  } else {
    bullet2 = `Hosted on GitHub under ${owner}/${repo.name}`;
  }

  let bullet3: string;
  if (homepageUrl) {
    let hostLabel = homepageUrl;
    try {
      hostLabel = new URL(homepageUrl).hostname;
    } catch {
      // Keep raw URL if URL parser rejects
    }
    bullet3 = `Live deployment active at ${hostLabel} · ${stars} stars, ${forks} forks`;
  } else if (owner.toLowerCase() !== GITHUB_USERNAME.toLowerCase()) {
    bullet3 = `Collaborative repository with @${owner} · ${stars} stars, ${forks} forks, ${issues} open issues`;
  } else {
    bullet3 = `Public repository telemetry: ${stars} stars, ${forks} forks, ${issues} open issues`;
  }

  return [bullet1, bullet2, bullet3];
}

export function isPersonalProjectCard(
  project: Pick<DynamicProjectCardData, 'owner' | 'isFork'>
): boolean {
  return (
    project.owner.toLowerCase() === GITHUB_USERNAME.toLowerCase() &&
    !Boolean(project.isFork)
  );
}

export function sortProjectCardsForDisplay(
  cards: DynamicProjectCardData[]
): DynamicProjectCardData[] {
  return [...cards].sort((a, b) => {
    const aPersonal = isPersonalProjectCard(a) ? 0 : 1;
    const bPersonal = isPersonalProjectCard(b) ? 0 : 1;
    if (aPersonal !== bPersonal) {
      return aPersonal - bPersonal;
    }

    if (Boolean(a.homepageUrl) !== Boolean(b.homepageUrl)) {
      return a.homepageUrl ? -1 : 1;
    }

    const timeA = a.pushedAt ? Date.parse(a.pushedAt) || 0 : 0;
    const timeB = b.pushedAt ? Date.parse(b.pushedAt) || 0 : 0;
    return timeB - timeA;
  });
}

export function buildDynamicProjectCards(
  liveRepos: RawGitHubRepo[],
  commitsByFullName: Record<string, CommitSummaryInfo>
): DynamicProjectCardData[] {
  const deduped = new Map<string, RawGitHubRepo>();

  for (const repo of liveRepos) {
    if (!repo || !repo.name || repo.private) continue;
    const owner =
      repo.owner?.login ||
      (repo.full_name?.includes('/') ? repo.full_name.split('/')[0] : GITHUB_USERNAME);
    const fullName = repo.full_name || `${owner}/${repo.name}`;
    deduped.set(fullName.toLowerCase(), {
      ...repo,
      full_name: fullName,
      owner: { login: owner },
    });
  }

  // Fallback to tracked baseline specs if network fetch returned empty
  if (deduped.size === 0) {
    return sortProjectCardsForDisplay(
      FEATURED_TRACKER_SPECS.map((spec) => {
        const isCollaborative =
          spec.owner.toLowerCase() !== GITHUB_USERNAME.toLowerCase();
        const enrichment = getRepoEnrichment(spec.repoName);
        return {
          id: spec.fullName.toLowerCase(),
          name: spec.repoName,
          fullName: spec.fullName,
          owner: spec.owner,
          isCollaborative,
          isFork: false,
          status: 'In Development',
          year: '2026',
          techBadges: [spec.language],
          description: spec.description,
          achievementBadge: enrichment.achievementBadge,
          roleNote: enrichment.roleNote,
          highlights: [
            `Primary language: ${spec.language}`,
            `Recent commit snapshot: "${spec.latestCommitMessage}"`,
            isCollaborative
              ? `Collaborative project maintained with @${spec.owner}`
              : `Hosted on GitHub under @${spec.owner}`,
          ],
          homepageUrl: null,
          htmlUrl: `https://github.com/${spec.owner}/${spec.repoName}`,
          language: spec.language,
          topics: [],
          stargazersCount: 0,
          forksCount: 0,
          openIssuesCount: 0,
          defaultBranch: 'main',
          pushedAt: null,
          latestCommitMessage: spec.latestCommitMessage,
          commitCount: 0,
          source: 'fallback',
        };
      })
    );
  }

  const cards: DynamicProjectCardData[] = Array.from(deduped.values()).map(
    (repo) => {
      const owner =
        repo.owner?.login ||
        (repo.full_name?.includes('/') ? repo.full_name.split('/')[0] : GITHUB_USERNAME);
      const fullName = repo.full_name || `${owner}/${repo.name}`;
      const isCollaborative =
        owner.toLowerCase() !== GITHUB_USERNAME.toLowerCase();
      const isFork = Boolean(repo.fork);
      const homepageUrl = normalizeHomepageUrl(repo.homepage);
      const language = repo.language?.trim() || 'Repository';
      const visibleTopics = extractVisibleTopics(repo.topics);
      const commitInfo =
        commitsByFullName[fullName.toLowerCase()] ??
        commitsByFullName[fullName] ??
        null;
      const enrichment = getRepoEnrichment(repo.name);

      return {
        id: fullName.toLowerCase(),
        name: repo.name,
        fullName,
        owner,
        isCollaborative,
        isFork,
        status: homepageUrl ? 'Shipped' : 'In Development',
        year: extractRepoYear(repo.pushed_at, repo.created_at),
        techBadges: deriveTechBadges(repo.language, repo.topics),
        description:
          repo.description?.trim() ||
          `${isCollaborative || isFork ? 'Collaborative' : 'Public'} GitHub repository under @${owner} built with ${language}.`,
        achievementBadge: enrichment.achievementBadge,
        roleNote: enrichment.roleNote,
        highlights: deriveProjectHighlights(repo, commitInfo),
        homepageUrl,
        htmlUrl: repo.html_url || `https://github.com/${fullName}`,
        language,
        topics: visibleTopics,
        stargazersCount: repo.stargazers_count ?? 0,
        forksCount: repo.forks_count ?? 0,
        openIssuesCount: repo.open_issues_count ?? 0,
        defaultBranch: repo.default_branch?.trim() || 'main',
        pushedAt: repo.pushed_at ?? null,
        latestCommitMessage: commitInfo?.latestCommitMessage ?? null,
        commitCount: commitInfo?.commitCount ?? 0,
        source: 'live',
      };
    }
  );

  return sortProjectCardsForDisplay(cards);
}

export interface DirectRepoFetchResult {
  repo?: RawGitHubRepo | null;
  commitCount?: number;
  latestCommitMessage?: string | null;
}

export function buildTrackerNodesFromRepos(
  liveRepos: RawGitHubRepo[],
  commitsByFullName: Record<string, CommitSummaryInfo>,
  nowMs: number = Date.now()
): TrackerProjectNode[] {
  const byFullName = new Map<string, RawGitHubRepo>();
  const bySlug = new Map<string, RawGitHubRepo>();

  for (const repo of liveRepos) {
    if (!repo || !repo.name || repo.private) continue;
    const owner =
      repo.owner?.login ||
      (repo.full_name?.includes('/') ? repo.full_name.split('/')[0] : GITHUB_USERNAME);
    const fullName = repo.full_name || `${owner}/${repo.name}`;
    byFullName.set(fullName.toLowerCase(), repo);
    bySlug.set(`${owner.toLowerCase()}/${normalizeRepoSlug(repo.name)}`, repo);
  }

  return FEATURED_TRACKER_SPECS.map((spec) => {
    const repo =
      byFullName.get(spec.fullName.toLowerCase()) ??
      bySlug.get(
        `${spec.owner.toLowerCase()}/${normalizeRepoSlug(spec.repoName)}`
      );

    if (!repo || repo.private) {
      return {
        key: spec.key,
        owner: spec.owner,
        repoName: spec.repoName,
        fullName: spec.fullName,
        displayName: spec.displayName,
        description: spec.description,
        language: spec.language,
        progress: spec.defaultProgress,
        progressMethod: 'fallback',
        commitCount: 0,
        homepageUrl: null,
        isActive: false,
        pushedAt: null,
        latestCommitMessage: spec.latestCommitMessage,
        htmlUrl: `https://github.com/${spec.owner}/${spec.repoName}`,
        source: 'fallback',
        defaultPosition: spec.defaultPosition,
      };
    }

    const fullName = repo.full_name || spec.fullName;
    const commitInfo =
      commitsByFullName[fullName.toLowerCase()] ??
      commitsByFullName[fullName] ??
      commitsByFullName[spec.fullName.toLowerCase()];

    const commitCount = commitInfo?.commitCount ?? 0;
    const { progress, method } = calculateAutoProgress({
      description: repo.description,
      commitCount,
      homepage: repo.homepage,
      pushedAt: repo.pushed_at,
      topics: repo.topics,
      nowMs,
    });

    const homepageUrl = normalizeHomepageUrl(repo.homepage);
    const commitMsg = commitInfo?.latestCommitMessage?.trim();

    return {
      key: spec.key,
      owner: spec.owner,
      repoName: repo.name || spec.repoName,
      fullName,
      displayName: repo.name || spec.displayName,
      description: repo.description?.trim() || spec.description,
      language: repo.language?.trim() || spec.language,
      progress,
      progressMethod: method,
      commitCount,
      homepageUrl,
      isActive: isRecentlyActive(repo.pushed_at, nowMs),
      pushedAt: repo.pushed_at ?? null,
      latestCommitMessage: commitMsg || spec.latestCommitMessage,
      htmlUrl:
        repo.html_url || `https://github.com/${spec.owner}/${spec.repoName}`,
      source: 'live',
      defaultPosition: spec.defaultPosition,
    };
  });
}

export function buildTrackerNodesFromDirectFetches(
  fetchedByFullName: Record<string, DirectRepoFetchResult>,
  nowMs: number = Date.now()
): TrackerProjectNode[] {
  const repos: RawGitHubRepo[] = [];
  const commitsByFullName: Record<string, CommitSummaryInfo> = {};

  for (const [fullName, entry] of Object.entries(fetchedByFullName)) {
    if (entry.repo) {
      repos.push(entry.repo);
      commitsByFullName[fullName.toLowerCase()] = {
        commitCount:
          typeof entry.commitCount === 'number'
            ? entry.commitCount
            : entry.latestCommitMessage
              ? 1
              : 0,
        latestCommitMessage: entry.latestCommitMessage ?? null,
      };
    }
  }

  return buildTrackerNodesFromRepos(repos, commitsByFullName, nowMs);
}

export function formatPushedTimestamp(pushedAt: string | null): string {
  if (!pushedAt) {
    return 'Cached snapshot (repository private or offline)';
  }
  const timestamp = Date.parse(pushedAt);
  if (Number.isNaN(timestamp)) {
    return 'Unknown push date';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp));
}

const KNOWN_REPO_STACK_ALIASES: Record<string, string[]> = {
  'study-track': ['react', 'vite', 'supabase'],
  'earth-jukebox': ['react', 'vite'],
  'neon-orbit': ['vite'],
  'aura-travel': ['react', 'vite'],
  'stale-detector': ['ai', 'google ai studio'],
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function containsWholeToken(text: string, token: string): boolean {
  if (!text || !token) return false;
  const pattern = new RegExp(
    `(^|[^a-z0-9])${escapeRegExp(token)}([^a-z0-9]|$)`,
    'i'
  );
  return pattern.test(text);
}

function expandTechQueryAliases(techQuery: string): Set<string> {
  const normalized = techQuery.trim().toLowerCase();
  const queryAliases = new Set<string>([normalized]);
  if (normalized === 'google ai studio' || normalized === 'google-ai-studio') {
    queryAliases.add('ai');
    queryAliases.add('gemini');
    queryAliases.add('llm');
  } else if (normalized === 'ai' || normalized === 'ai/ml') {
    queryAliases.add('ai');
    queryAliases.add('ai/ml');
    queryAliases.add('google ai studio');
    queryAliases.add('gemini');
    queryAliases.add('llm');
    queryAliases.add('freshness');
  } else if (normalized === 'c-lang') {
    queryAliases.delete('c-lang');
    queryAliases.add('c');
  } else if (
    normalized === 'javascript/typescript' ||
    normalized === 'js/ts'
  ) {
    queryAliases.add('javascript');
    queryAliases.add('typescript');
  } else if (normalized === 'python libraries (folium)') {
    queryAliases.add('python');
    queryAliases.add('folium');
  } else if (normalized === 'git & github') {
    queryAliases.add('git');
    queryAliases.add('github');
  } else if (normalized === 'java (currently learning)') {
    queryAliases.add('java');
  }
  return queryAliases;
}

export function matchesTechFilter(
  project: DynamicProjectCardData,
  techQuery: string
): boolean {
  const normalized = techQuery.trim().toLowerCase();
  if (!normalized) return true;

  const queryAliases = expandTechQueryAliases(normalized);

  const exactTokens = new Set<string>(
    [project.language, ...project.techBadges, ...project.topics]
      .filter(Boolean)
      .map((t) => t.trim().toLowerCase())
  );

  const repoKey = project.name.trim().toLowerCase();
  for (const alias of KNOWN_REPO_STACK_ALIASES[repoKey] ?? []) {
    exactTokens.add(alias);
  }

  for (const candidate of queryAliases) {
    if (exactTokens.has(candidate)) {
      return true;
    }
    if (
      containsWholeToken(project.description, candidate) ||
      containsWholeToken(project.name, candidate)
    ) {
      return true;
    }
  }

  return false;
}

export function matchesConceptTechFilter(
  conceptName: string,
  conceptBadges: string[],
  conceptDescription: string,
  techQuery: string | null
): boolean {
  if (!techQuery || !techQuery.trim()) return true;
  const queryAliases = expandTechQueryAliases(techQuery);
  const exactTokens = new Set<string>(
    conceptBadges.map((badge) => badge.trim().toLowerCase())
  );

  for (const candidate of queryAliases) {
    if (exactTokens.has(candidate)) return true;
    if (
      containsWholeToken(conceptDescription, candidate) ||
      containsWholeToken(conceptName, candidate)
    ) {
      return true;
    }
  }
  return false;
}

export function filterProjectsByTech(
  projects: DynamicProjectCardData[],
  selectedTech: string | null
): DynamicProjectCardData[] {
  if (!selectedTech || !selectedTech.trim()) {
    return projects;
  }
  return projects.filter((project) => matchesTechFilter(project, selectedTech));
}

export function extractFilterableRepoTechs(
  projects: DynamicProjectCardData[]
): string[] {
  const ordered: string[] = [];
  const seen = new Set<string>();
  const ACRONYMS: Record<string, string> = {
    ai: 'AI',
    api: 'API',
    cli: 'CLI',
    css: 'CSS',
    html: 'HTML',
    iot: 'IoT',
    llm: 'LLM',
  };

  const addTech = (label: string) => {
    const clean = label.trim();
    if (!clean) return;
    const key = clean.toLowerCase();
    if (key === 'github' || key === 'repository') return;
    if (!seen.has(key)) {
      seen.add(key);
      ordered.push(ACRONYMS[key] ?? clean);
    }
  };

  for (const p of projects) {
    addTech(p.language);
    for (const badge of p.techBadges) {
      addTech(badge);
    }
  }

  // Ensure key portfolio filters (JavaScript, AI) remain accessible when relevant repos exist
  if (projects.some((p) => matchesTechFilter(p, 'AI'))) {
    addTech('AI');
  }

  return ordered;
}

export interface LanguageBreakdownSegment {
  name: string;
  count: number;
  percentage: number;
  barColorClass: string;
  dotColorClass: string;
}

export interface HeroTelemetrySummary {
  totalRepos: number;
  shippedCount: number;
  totalCommitsCounted: number;
  languageCount: number;
  languages: LanguageBreakdownSegment[];
  latestPushAt: string | null;
  latestPushFormatted: string;
  isLiveSynced: boolean;
}

const LANGUAGE_BAR_PALETTE: { bar: string; dot: string }[] = [
  { bar: 'bg-cyan-400', dot: 'bg-cyan-400' },
  { bar: 'bg-sky-500', dot: 'bg-sky-500' },
  { bar: 'bg-emerald-400', dot: 'bg-emerald-400' },
  { bar: 'bg-indigo-400', dot: 'bg-indigo-400' },
  { bar: 'bg-slate-400', dot: 'bg-slate-400' },
];

export function computeHeroTelemetry(
  projects: DynamicProjectCardData[],
  lastSyncedAt: number | null
): HeroTelemetrySummary {
  const totalRepos = projects.length;
  const shippedCount = projects.filter((p) => p.status === 'Shipped').length;
  const totalCommitsCounted = projects.reduce(
    (sum, p) => sum + Math.max(0, p.commitCount || 0),
    0
  );

  const langCounts = new Map<string, number>();
  for (const project of projects) {
    const lang = project.language?.trim();
    if (!lang || lang.toLowerCase() === 'repository') continue;
    langCounts.set(lang, (langCounts.get(lang) ?? 0) + 1);
  }

  const sortedLangs = Array.from(langCounts.entries()).sort(
    (a, b) => b[1] - a[1]
  );
  const totalLangRepos = sortedLangs.reduce((acc, [, count]) => acc + count, 0);

  const languages: LanguageBreakdownSegment[] = sortedLangs
    .slice(0, 5)
    .map(([name, count], idx) => {
      const palette =
        LANGUAGE_BAR_PALETTE[idx] ??
        LANGUAGE_BAR_PALETTE[LANGUAGE_BAR_PALETTE.length - 1];
      const percentage =
        totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0;
      return {
        name,
        count,
        percentage,
        barColorClass: palette.bar,
        dotColorClass: palette.dot,
      };
    });

  let latestMs = 0;
  let latestPushAt: string | null = null;
  for (const project of projects) {
    if (!project.pushedAt) continue;
    const ms = Date.parse(project.pushedAt);
    if (!Number.isNaN(ms) && ms > latestMs) {
      latestMs = ms;
      latestPushAt = project.pushedAt;
    }
  }

  const latestPushFormatted = latestPushAt
    ? formatPushedTimestamp(latestPushAt)
    : lastSyncedAt
      ? new Intl.DateTimeFormat('en-US', {
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date(lastSyncedAt))
      : 'Awaiting live sync';

  const isLiveSynced = projects.some((p) => p.source === 'live');

  return {
    totalRepos,
    shippedCount,
    totalCommitsCounted,
    languageCount: langCounts.size,
    languages,
    latestPushAt,
    latestPushFormatted,
    isLiveSynced,
  };
}

export type ArchitectureNodeId = 'client' | 'logic' | 'data' | 'deploy';

export interface ArchitectureNodeSpec {
  id: ArchitectureNodeId;
  stageLabel: string;
  title: string;
  subtitle: string;
  techTags: string[];
  roleDescription: string;
}

export function deriveProjectArchitecture(
  project: DynamicProjectCardData
): ArchitectureNodeSpec[] {
  const key = project.name.trim().toLowerCase();
  const lang = project.language || 'JavaScript';
  let deployHost = 'GitHub Source';
  if (project.homepageUrl) {
    try {
      deployHost = new URL(project.homepageUrl).hostname;
    } catch {
      deployHost = project.homepageUrl;
    }
  }

  if (key === 'study-track') {
    return [
      {
        id: 'client',
        stageLabel: '01 Client UI',
        title: 'React + Vite SPA',
        subtitle: `${lang} · Tailwind Interface`,
        techTags: ['React', 'Vite', 'JavaScript'],
        roleDescription:
          'Renders the interactive academic planner, daily sprint queue, and responsive dark-mode cognitive load meter.',
      },
      {
        id: 'logic',
        stageLabel: '02 Logic Layer',
        title: 'Cognitive Load Engine',
        subtitle: 'Difficulty-Weighted Sprints',
        techTags: ['JavaScript', 'React'],
        roleDescription:
          'Computes weighted study capacity across task duration and difficulty tiers so exam-week fatigue stays visible.',
      },
      {
        id: 'data',
        stageLabel: '03 Persistence',
        title: 'Supabase Postgres',
        subtitle: 'Auth & Row-Level Policies',
        techTags: ['Supabase', 'PostgreSQL'],
        roleDescription:
          'Persists user study blocks, subject metadata, and completion streaks securely via Supabase Postgres schemas.',
      },
      {
        id: 'deploy',
        stageLabel: '04 Edge Delivery',
        title: 'Vercel Deployment',
        subtitle: deployHost,
        techTags: ['Vercel', 'Vite'],
        roleDescription:
          `Serves production ES bundles and static assets over global CDN at ${deployHost}.`,
      },
    ];
  }

  if (key === 'stale-detector') {
    return [
      {
        id: 'client',
        stageLabel: '01 Client UI',
        title: 'Freshness Audit UI',
        subtitle: 'Interactive Claim Verifier',
        techTags: ['React', 'Vite', 'TypeScript'],
        roleDescription:
          'Captures LLM responses and renders explainable 0–100 freshness reports with inline source citations.',
      },
      {
        id: 'logic',
        stageLabel: '02 API / Agents',
        title: 'Claim Extractor API',
        subtitle: `${lang} Serverless Pipeline`,
        techTags: ['Python', 'AI', 'Google AI Studio'],
        roleDescription:
          'Parses time-sensitive assertions from model answers and orchestrates live verification checks.',
      },
      {
        id: 'data',
        stageLabel: '03 AI & Grounding',
        title: 'Gemini + Web Search',
        subtitle: 'Live Source Verification',
        techTags: ['AI', 'Google AI Studio', 'Python'],
        roleDescription:
          'Cross-checks claims against live web search results and scores freshness via Gemini & Tavily.',
      },
      {
        id: 'deploy',
        stageLabel: '04 Hosting',
        title: 'Vercel Deployment',
        subtitle: deployHost,
        techTags: ['Vercel'],
        roleDescription:
          `Deployed full-stack audit experience accessible live at ${deployHost} (collab with @${project.owner}).`,
      },
    ];
  }

  const isPhysicsOrGame =
    key.includes('angry') || key.includes('asteroid');
  const dataLayerTitle = project.homepageUrl
    ? 'GitHub + Local State'
    : 'GitHub Repository';
  const dataLayerDesc = project.homepageUrl
    ? `Synchronizes repository telemetry from GitHub API (@${project.owner}) alongside client-side state persistence.`
    : `Versioned source tree hosted on GitHub (${project.fullName}) on the '${project.defaultBranch}' branch.`;

  return [
    {
      id: 'client',
      stageLabel: '01 Client UI',
      title: isPhysicsOrGame ? `${lang} Canvas UI` : 'Client UI (React/Vite)',
      subtitle: `${lang} · Interactive View`,
      techTags: [lang, ...project.techBadges, 'React', 'Vite'],
      roleDescription: isPhysicsOrGame
        ? `Renders real-time 2D simulation frames and responsive user controls in ${lang}.`
        : `Presents responsive UI views and interactive state built with ${lang} and modern web primitives.`,
    },
    {
      id: 'logic',
      stageLabel: '02 Logic Layer',
      title: isPhysicsOrGame ? 'Simulation Engine' : 'API & State Layer',
      subtitle: project.topics[0] ? `Topics: ${project.topics.slice(0, 2).join(', ')}` : 'Core Module Logic',
      techTags: [lang, ...project.topics],
      roleDescription: isPhysicsOrGame
        ? 'Executes collision math, frame updates, and deterministic gameplay transitions.'
        : 'Coordinates data transformations, client routing, and interactive event handlers.',
    },
    {
      id: 'data',
      stageLabel: '03 Data / GitHub',
      title: dataLayerTitle,
      subtitle: `${project.commitCount > 0 ? `${project.commitCount} commits` : `Branch: ${project.defaultBranch}`}`,
      techTags: ['GitHub', ...project.topics],
      roleDescription: dataLayerDesc,
    },
    {
      id: 'deploy',
      stageLabel: '04 Deployment',
      title: project.homepageUrl ? 'Vercel Deployment' : 'Source Distribution',
      subtitle: deployHost,
      techTags: project.homepageUrl ? ['Vercel'] : ['GitHub'],
      roleDescription: project.homepageUrl
        ? `Continuously deployed and publicly accessible at ${deployHost}.`
        : `Ready for live deployment; full source and commit history hosted on GitHub.`,
    },
  ];
}

export function doesArchitectureNodeMatchTech(
  node: ArchitectureNodeSpec,
  selectedTech: string | null
): boolean {
  if (!selectedTech || !selectedTech.trim()) return false;
  const query = selectedTech.trim().toLowerCase();
  const candidates = expandTechQueryAliases(query);

  const nodeTags = node.techTags.map((t) => t.trim().toLowerCase());
  for (const candidate of candidates) {
    if (nodeTags.includes(candidate)) return true;
    if (
      containsWholeToken(node.title, candidate) ||
      containsWholeToken(node.subtitle, candidate)
    ) {
      return true;
    }
  }
  return false;
}

export function getLandSafeArchitectureNodes(): ArchitectureNodeSpec[] {
  return [
    {
      id: 'client',
      stageLabel: '01 Geospatial UI',
      title: 'Folium Interactive Map',
      subtitle: 'Northeast India Risk Zones',
      techTags: ['Folium', 'Python', 'Geospatial'],
      roleDescription:
        'Renders terrain heatmaps, district boundaries, and landslide hazard pins across Northeast India.',
    },
    {
      id: 'logic',
      stageLabel: '02 AI / Risk Model',
      title: 'Python ML Scoring',
      subtitle: 'Rainfall & Slope Signals',
      techTags: ['Python', 'AI', 'AI/ML'],
      roleDescription:
        'Evaluates precipitation thresholds, elevation gradients, and historical terrain vulnerability indices.',
    },
    {
      id: 'data',
      stageLabel: '03 Telemetry Feeds',
      title: 'IoT & Regional Sensors',
      subtitle: 'Rainfall & Soil Moisture',
      techTags: ['IoT', 'Python', 'Geospatial'],
      roleDescription:
        'Aggregates simulated field moisture readings and weather alerts into structured risk-monitoring layers.',
    },
    {
      id: 'deploy',
      stageLabel: '04 Early Warning',
      title: 'Alert Concept View',
      subtitle: 'Smart India Hackathon',
      techTags: ['AI/ML', 'Folium'],
      roleDescription:
        'Translates computed hazard tiers into timely regional advisories for rapid disaster preparedness.',
    },
  ];
}


