import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CACHE_TTL_MS,
  FEATURED_TRACKER_SPECS,
  buildDynamicProjectCards,
  buildTrackerNodesFromDirectFetches,
  calculateAutoProgress,
  clampNodePosition,
  computeHeroTelemetry,
  deriveProjectArchitecture,
  deriveTechBadges,
  doesArchitectureNodeMatchTech,
  extractFilterableRepoTechs,
  filterProjectsByTech,
  getLandSafeArchitectureNodes,
  getRepoEnrichment,
  isCacheFresh,
  isRecentlyActive,
  matchesConceptTechFilter,
  matchesTechFilter,
  normalizeHomepageUrl,
  parseProgressFromTopics,
} from './githubTracker';

test('FEATURED_TRACKER_SPECS tracks the exact 5 owner/repo pairs including PurabTomar/stale-detector', () => {
  const fullNames = FEATURED_TRACKER_SPECS.map((s) => s.fullName);
  assert.deepEqual(fullNames.sort(), [
    'PurabTomar/stale-detector',
    'architajain902-hope/Angry-Bird12',
    'architajain902-hope/Earth-Jukebox',
    'architajain902-hope/neon-orbit',
    'architajain902-hope/study-track',
  ]);
});

test('deriveTechBadges prioritizes language and excludes progress-* override tags', () => {
  assert.deepEqual(
    deriveTechBadges('TypeScript', ['react', 'progress-85', 'React', 'vite']),
    ['TypeScript', 'react', 'vite']
  );
  assert.deepEqual(deriveTechBadges(null, ['progress-90']), ['GitHub']);
});

test('buildDynamicProjectCards keeps personal non-forked repos first and places collaborative/forked repos at the bottom', () => {
  const cards = buildDynamicProjectCards(
    [
      {
        name: 'Angry-Bird12',
        full_name: 'architajain902-hope/Angry-Bird12',
        owner: { login: 'architajain902-hope' },
        description: 'Physics slingshot game prototype',
        language: 'JavaScript',
        homepage: '',
        topics: ['physics', 'canvas'],
        pushed_at: '2026-04-12T10:00:00Z',
        html_url: 'https://github.com/architajain902-hope/Angry-Bird12',
        stargazers_count: 3,
        forks_count: 1,
        open_issues_count: 0,
        fork: false,
      },
      {
        name: 'study-track',
        full_name: 'architajain902-hope/study-track',
        owner: { login: 'architajain902-hope' },
        description: 'Academic planner and focus tracker',
        language: 'JavaScript',
        homepage: 'https://study-track-demo.vercel.app',
        topics: ['react', 'supabase', 'progress-90'],
        pushed_at: '2026-05-01T10:00:00Z',
        html_url: 'https://github.com/architajain902-hope/study-track',
        stargazers_count: 7,
        forks_count: 2,
        open_issues_count: 1,
        fork: false,
      },
      {
        name: 'stale-detector',
        full_name: 'PurabTomar/stale-detector',
        owner: { login: 'PurabTomar' },
        description: 'Flags stale PRs and inactive repos',
        language: 'TypeScript',
        homepage: 'https://stale-detector.vercel.app',
        topics: ['cli', 'automation'],
        pushed_at: '2026-12-01T10:00:00Z',
        html_url: 'https://github.com/PurabTomar/stale-detector',
        stargazers_count: 12,
        forks_count: 4,
        open_issues_count: 2,
        fork: false,
      },
      {
        name: 'forked-starter',
        full_name: 'architajain902-hope/forked-starter',
        owner: { login: 'architajain902-hope' },
        description: 'Forked community template',
        language: 'TypeScript',
        homepage: 'https://forked-starter.vercel.app',
        topics: ['starter'],
        pushed_at: '2026-11-29T10:00:00Z',
        html_url: 'https://github.com/architajain902-hope/forked-starter',
        stargazers_count: 1,
        forks_count: 0,
        open_issues_count: 0,
        fork: true,
      },
    ],
    {
      'architajain902-hope/study-track': {
        commitCount: 12,
        latestCommitMessage: 'feat: bento dashboard layout',
      },
    }
  );

  assert.equal(cards.length, 4);
  // Personal non-forked repos strictly appear first at the top (even if collaborative/forked repos have homepages & newer pushes)
  assert.equal(cards[0].name, 'study-track');
  assert.equal(cards[0].status, 'Shipped');
  assert.equal(cards[0].year, '2026');
  assert.equal(cards[0].homepageUrl, 'https://study-track-demo.vercel.app');
  assert.deepEqual(cards[0].techBadges, ['JavaScript', 'react', 'supabase']);
  assert.equal(cards[0].highlights.length, 3);
  assert.ok(cards[0].highlights[1].includes('feat: bento dashboard layout'));

  assert.equal(cards[1].name, 'Angry-Bird12');
  assert.equal(cards[1].isCollaborative, false);
  assert.equal(cards[1].isFork, false);

  // Collaborative and forked repos appear at the bottom below all personal repos
  assert.equal(cards[2].fullName, 'PurabTomar/stale-detector');
  assert.equal(cards[2].isCollaborative, true);
  assert.ok(cards[2].highlights[2].includes('stale-detector') || cards[2].highlights[2].includes('@PurabTomar'));

  assert.equal(cards[3].fullName, 'architajain902-hope/forked-starter');
  assert.equal(cards[3].isFork, true);
});

test('calculateAutoProgress computes exact live activity score unless overridden by topic', () => {
  const now = Date.UTC(2026, 11, 2, 12, 0, 0);
  const fiveDaysAgo = new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString();
  const thirtyDaysAgo = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString();
  const ninetyDaysAgo = new Date(now - 90 * 24 * 60 * 60 * 1000).toISOString();

  assert.deepEqual(
    calculateAutoProgress({
      description: 'Academic planner',
      commitCount: 25,
      homepage: 'https://study-track.vercel.app',
      pushedAt: fiveDaysAgo,
      nowMs: now,
    }),
    { progress: 100, method: 'auto' }
  );

  assert.deepEqual(
    calculateAutoProgress({
      description: '   ',
      commitCount: 8,
      homepage: '',
      pushedAt: thirtyDaysAgo,
      nowMs: now,
    }),
    { progress: 36, method: 'auto' }
  );

  assert.deepEqual(
    calculateAutoProgress({
      description: 'Physics demo',
      commitCount: 3,
      homepage: 'https://demo.example.com',
      pushedAt: ninetyDaysAgo,
      nowMs: now,
    }),
    { progress: 46, method: 'auto' }
  );

  assert.deepEqual(
    calculateAutoProgress({
      description: '',
      commitCount: 1,
      homepage: null,
      pushedAt: ninetyDaysAgo,
      topics: ['react', 'progress-87'],
      nowMs: now,
    }),
    { progress: 87, method: 'topic' }
  );
});

test('parseProgressFromTopics extracts progress-N and clamps bounds', () => {
  assert.equal(parseProgressFromTopics(['react', 'progress-85'], 50), 85);
  assert.equal(parseProgressFromTopics(['PROGRESS-120'], 50), 100);
  assert.equal(parseProgressFromTopics(['vite', 'supabase'], 64), 64);
});

test('normalizeHomepageUrl accepts valid URLs and rejects unsafe schemes', () => {
  assert.equal(
    normalizeHomepageUrl('https://study-track.vercel.app'),
    'https://study-track.vercel.app'
  );
  assert.equal(
    normalizeHomepageUrl('study-track.vercel.app'),
    'https://study-track.vercel.app'
  );
  assert.equal(normalizeHomepageUrl('javascript:alert(1)'), null);
  assert.equal(normalizeHomepageUrl('   '), null);
});

test('isRecentlyActive detects pushed_at within last 7 days', () => {
  const now = Date.UTC(2026, 11, 2, 12, 0, 0);
  const twoDaysAgo = new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString();
  const tenDaysAgo = new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString();

  assert.equal(isRecentlyActive(twoDaysAgo, now), true);
  assert.equal(isRecentlyActive(tenDaysAgo, now), false);
  assert.equal(isRecentlyActive(null, now), false);
});

test('isCacheFresh honors 10-minute TTL window', () => {
  const now = 1_700_000_000_000;
  assert.equal(isCacheFresh(now - 5 * 60 * 1000, now), true);
  assert.equal(isCacheFresh(now - CACHE_TTL_MS - 1, now), false);
});

test('buildTrackerNodesFromDirectFetches maps live cross-owner repos including PurabTomar/stale-detector', () => {
  const now = Date.UTC(2026, 11, 2, 12, 0, 0);
  const recentPush = new Date(now - 24 * 60 * 60 * 1000).toISOString();

  const merged = buildTrackerNodesFromDirectFetches(
    {
      'architajain902-hope/study-track': {
        repo: {
          name: 'study-track',
          full_name: 'architajain902-hope/study-track',
          owner: { login: 'architajain902-hope' },
          description: 'Academic planner',
          language: 'JavaScript',
          homepage: 'https://study-track-demo.vercel.app',
          topics: [],
          pushed_at: recentPush,
          html_url: 'https://github.com/architajain902-hope/study-track',
        },
        commitCount: 15,
        latestCommitMessage: 'feat: sync study blocks',
      },
      'PurabTomar/stale-detector': {
        repo: {
          name: 'stale-detector',
          full_name: 'PurabTomar/stale-detector',
          owner: { login: 'PurabTomar' },
          description: 'Detects stale repos',
          language: 'TypeScript',
          homepage: '',
          topics: ['progress-91'],
          pushed_at: '2026-01-01T00:00:00Z',
          html_url: 'https://github.com/PurabTomar/stale-detector',
        },
        commitCount: 10,
        latestCommitMessage: 'chore: release v1.2',
      },
    },
    now
  );

  assert.equal(merged.length, 5);

  const study = merged.find((n) => n.key === 'studytrack');
  assert.ok(study);
  assert.equal(study.source, 'live');
  assert.equal(study.progressMethod, 'auto');
  assert.equal(study.progress, 90);
  assert.equal(study.isActive, true);

  const stale = merged.find((n) => n.key === 'staledetector');
  assert.ok(stale);
  assert.equal(stale.source, 'live');
  assert.equal(stale.progressMethod, 'topic');
  assert.equal(stale.progress, 91);
  assert.equal(stale.owner, 'PurabTomar');
});

test('clampNodePosition keeps coordinates inside safe constellation bounds', () => {
  assert.deepEqual(clampNodePosition(-5, 110), { xPct: 10, yPct: 86 });
  assert.deepEqual(clampNodePosition(52.34, 44.67), { xPct: 52.3, yPct: 44.7 });
});

test('filterProjectsByTech matches stack badges, languages, aliases, and avoids substring false positives for C', () => {
  const sampleCards = buildDynamicProjectCards(
    [
      {
        name: 'study-track',
        full_name: 'architajain902-hope/study-track',
        owner: { login: 'architajain902-hope' },
        description: 'Academic planner',
        language: 'JavaScript',
        homepage: 'https://studytrack12.vercel.app',
        topics: [],
        pushed_at: '2026-09-15T10:00:00Z',
      },
      {
        name: 'stale-detector',
        full_name: 'PurabTomar/stale-detector',
        owner: { login: 'PurabTomar' },
        description: 'Audit AI freshness with live web verification',
        language: 'Python',
        homepage: 'https://stale-detector.vercel.app',
        topics: [],
        pushed_at: '2026-11-24T10:00:00Z',
      },
      {
        name: 'Earth-Jukebox',
        full_name: 'architajain902-hope/Earth-Jukebox',
        owner: { login: 'architajain902-hope' },
        description: 'Interactive global ambient soundscape',
        language: 'TypeScript',
        homepage: null,
        topics: [],
        pushed_at: '2026-09-10T10:00:00Z',
      },
    ],
    {}
  );

  // React matches study-track & Earth-Jukebox
  const reactMatches = filterProjectsByTech(sampleCards, 'React');
  assert.deepEqual(
    reactMatches.map((c) => c.name).sort(),
    ['Earth-Jukebox', 'study-track']
  );

  // Supabase matches study-track
  assert.deepEqual(
    filterProjectsByTech(sampleCards, 'Supabase').map((c) => c.name),
    ['study-track']
  );

  // JavaScript matches study-track strictly
  assert.deepEqual(
    filterProjectsByTech(sampleCards, 'JavaScript').map((c) => c.name),
    ['study-track']
  );

  // AI and Google AI Studio match stale-detector
  assert.deepEqual(
    filterProjectsByTech(sampleCards, 'AI').map((c) => c.name),
    ['stale-detector']
  );
  assert.deepEqual(
    filterProjectsByTech(sampleCards, 'Google AI Studio').map((c) => c.name),
    ['stale-detector']
  );

  // C does NOT falsely match JavaScript or React
  assert.equal(filterProjectsByTech(sampleCards, 'C').length, 0);
  assert.equal(matchesTechFilter(sampleCards[0], 'C'), false);

  // Null/empty returns all
  assert.equal(filterProjectsByTech(sampleCards, null).length, 3);

  // Dynamic tech badges extraction includes languages and AI
  const extracted = extractFilterableRepoTechs(sampleCards);
  assert.ok(extracted.includes('JavaScript'));
  assert.ok(extracted.includes('Python'));
  assert.ok(extracted.includes('TypeScript'));
  assert.ok(extracted.includes('AI'));
});

test('computeHeroTelemetry aggregates repo counts, active language breakdown, latest push, and live sync flag', () => {
  const cards = buildDynamicProjectCards(
    [
      {
        name: 'study-track',
        full_name: 'architajain902-hope/study-track',
        owner: { login: 'architajain902-hope' },
        description: 'Academic planner',
        language: 'JavaScript',
        homepage: 'https://studytrack12.vercel.app',
        topics: ['react', 'supabase'],
        pushed_at: '2026-10-12T10:00:00Z',
      },
      {
        name: 'neon-orbit',
        full_name: 'architajain902-hope/neon-orbit',
        owner: { login: 'architajain902-hope' },
        description: 'Orbit puzzle game',
        language: 'JavaScript',
        homepage: 'https://neon-orbit.vercel.app',
        topics: ['canvas'],
        pushed_at: '2026-11-28T15:30:00Z',
      },
      {
        name: 'stale-detector',
        full_name: 'PurabTomar/stale-detector',
        owner: { login: 'PurabTomar' },
        description: 'AI freshness analyzer',
        language: 'Python',
        homepage: '',
        topics: ['ai'],
        pushed_at: '2026-11-01T08:00:00Z',
      },
    ],
    {
      'architajain902-hope/study-track': { commitCount: 14, latestCommitMessage: 'feat: planner' },
      'architajain902-hope/neon-orbit': { commitCount: 9, latestCommitMessage: 'fix: orbit physics' },
    }
  );

  const summary = computeHeroTelemetry(cards, 1_764_300_000_000);
  assert.equal(summary.totalRepos, 3);
  assert.equal(summary.shippedCount, 2);
  assert.equal(summary.totalCommitsCounted, 23);
  assert.equal(summary.languageCount, 2);
  assert.equal(summary.isLiveSynced, true);
  assert.equal(summary.latestPushAt, '2026-11-28T15:30:00Z');
  assert.equal(summary.languages[0].name, 'JavaScript');
  assert.equal(summary.languages[0].percentage, 67);
  assert.equal(summary.languages[1].name, 'Python');
  assert.equal(summary.languages[1].percentage, 33);

  const emptySummary = computeHeroTelemetry([], null);
  assert.equal(emptySummary.totalRepos, 0);
  assert.equal(emptySummary.isLiveSynced, false);
  assert.equal(emptySummary.latestPushFormatted, 'Awaiting live sync');
});

test('deriveProjectArchitecture builds 4 tailored system nodes and matches Stack technologies cleanly', () => {
  const cards = buildDynamicProjectCards(
    [
      {
        name: 'study-track',
        full_name: 'architajain902-hope/study-track',
        owner: { login: 'architajain902-hope' },
        description: 'Academic planner',
        language: 'JavaScript',
        homepage: 'https://studytrack12.vercel.app',
        topics: ['react', 'supabase'],
        pushed_at: '2026-10-12T10:00:00Z',
      },
      {
        name: 'stale-detector',
        full_name: 'PurabTomar/stale-detector',
        owner: { login: 'PurabTomar' },
        description: 'Audit LLM outputs for stale facts',
        language: 'Python',
        homepage: 'https://stale-detector.vercel.app',
        topics: ['ai', 'gemini'],
        pushed_at: '2026-11-20T10:00:00Z',
      },
    ],
    {}
  );

  const studyCard = cards.find((c) => c.name === 'study-track')!;
  const staleCard = cards.find((c) => c.name === 'stale-detector')!;

  const studyNodes = deriveProjectArchitecture(studyCard);
  assert.equal(studyNodes.length, 4);
  assert.deepEqual(
    studyNodes.map((n) => n.id),
    ['client', 'logic', 'data', 'deploy']
  );
  assert.equal(studyNodes[2].title, 'Supabase Postgres');
  assert.equal(studyNodes[3].subtitle, 'studytrack12.vercel.app');

  assert.equal(doesArchitectureNodeMatchTech(studyNodes[0], 'React'), true);
  assert.equal(doesArchitectureNodeMatchTech(studyNodes[2], 'Supabase'), true);
  assert.equal(doesArchitectureNodeMatchTech(studyNodes[0], 'C'), false);

  const staleNodes = deriveProjectArchitecture(staleCard);
  assert.equal(staleNodes[2].title, 'Gemini + Web Search');
  assert.equal(doesArchitectureNodeMatchTech(staleNodes[2], 'Google AI Studio'), true);
  assert.equal(doesArchitectureNodeMatchTech(staleNodes[1], 'Python'), true);
});

test('getRepoEnrichment and buildDynamicProjectCards enrich study-track, Earth-Jukebox, and stale-detector', () => {
  assert.equal(
    getRepoEnrichment('study-track').achievementBadge,
    '3rd Place Winner — Build With AI Workshop'
  );
  assert.equal(
    getRepoEnrichment('Earth-Jukebox').achievementBadge,
    '7th Place — NASA Space Apps Challenge (Bhopal)'
  );
  assert.ok(
    getRepoEnrichment('stale-detector')
      .roleNote?.toLowerCase()
      .includes('information reliability tool evaluating content freshness')
  );

  const cards = buildDynamicProjectCards([], {});
  const study = cards.find((c) => c.name === 'study-track');
  const earth = cards.find((c) => c.name === 'Earth-Jukebox');
  const stale = cards.find((c) => c.name === 'stale-detector');
  assert.equal(
    study?.achievementBadge,
    '3rd Place Winner — Build With AI Workshop'
  );
  assert.equal(
    earth?.achievementBadge,
    '7th Place — NASA Space Apps Challenge (Bhopal)'
  );
  assert.ok(
    stale?.roleNote?.includes('information reliability tool evaluating content freshness')
  );
});

test('LandSafe NER concept filtering and architecture nodes match Python, Folium, and AI/ML', () => {
  const badges = ['Python', 'Folium', 'AI/ML', 'Geospatial', 'IoT'];
  const desc =
    'AI-driven landslide early-warning and risk-monitoring concept tailored for Northeast India, leveraging Python and Folium for geospatial visualization.';

  assert.equal(matchesConceptTechFilter('LandSafe NER', badges, desc, 'Python'), true);
  assert.equal(
    matchesConceptTechFilter('LandSafe NER', badges, desc, 'Python Libraries (Folium)'),
    true
  );
  assert.equal(matchesConceptTechFilter('LandSafe NER', badges, desc, 'AI'), true);
  assert.equal(matchesConceptTechFilter('LandSafe NER', badges, desc, 'Supabase'), false);

  const nodes = getLandSafeArchitectureNodes();
  assert.equal(nodes.length, 4);
  assert.equal(doesArchitectureNodeMatchTech(nodes[0], 'Folium'), true);
  assert.equal(doesArchitectureNodeMatchTech(nodes[1], 'Python'), true);
});

