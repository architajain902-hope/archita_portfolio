import {
  AlertCircle,
  Award,
  BarChart3,
  CheckCircle2,
  Clock,
  Code,
  Compass,
  ExternalLink,
  Filter,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  Layers,
  MapPin,
  Maximize2,
  Network,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { CONCEPT_PROJECTS } from '../data/portfolioData';
import {
  GITHUB_USERNAME,
  deriveProjectArchitecture,
  doesArchitectureNodeMatchTech,
  filterProjectsByTech,
  formatPushedTimestamp,
  getLandSafeArchitectureNodes,
  getRepoEnrichment,
  isPersonalProjectCard,
  matchesConceptTechFilter,
  sortProjectCardsForDisplay,
  type DynamicProjectCardData,
} from '../utils/githubTracker';
import type { ConceptProjectItem } from '../utils/portfolioLogic';
import { ProjectArchitectureDiagram } from './ProjectArchitectureDiagram';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  projects: DynamicProjectCardData[];
  activeTechFilter: string | null;
  onSelectTechFilter: (tech: string | null) => void;
  globalArchitectureMode: boolean;
  globalArchitectureToggleSeq: number;
  syncing: boolean;
  lastSyncedAt: number | null;
  syncStatusLabel: string;
  onSyncLive: () => void;
}

const IFRAME_BASE_WIDTH = 1280;
const IFRAME_BASE_HEIGHT = 800;

function ScaledLiveIframe({
  url,
  title,
  onIframeError,
}: {
  url: string;
  title: string;
  onIframeError: () => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.45);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(Math.min(1, width / IFRAME_BASE_WIDTH));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#060910]"
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#060910]/90 text-xs text-slate-400"
        >
          <span>Loading live preview...</span>
        </div>
      )}
      <iframe
        src={url}
        title={title}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        onLoad={() => setLoaded(true)}
        onError={onIframeError}
        style={{
          width: `${IFRAME_BASE_WIDTH}px`,
          height: `${IFRAME_BASE_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="border-0 bg-[#0b101b]"
      />
    </div>
  );
}

function RepoStatsFallbackPreview({
  project,
  blockedReason,
}: {
  project: DynamicProjectCardData;
  blockedReason: 'none' | 'xfo' | 'toggle';
}) {
  return (
    <div
      data-testid={`repo-stats-fallback-${project.name}`}
      className="flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#060a13] p-5"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
            <GitBranch className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span className="truncate">{project.fullName}</span>
          </div>
          <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300">
            {project.defaultBranch} · {project.language}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Star className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>Stars</span>
            </div>
            <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
              {project.stargazersCount}
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <GitFork className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Forks</span>
            </div>
            <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
              {project.forksCount}
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <AlertCircle
                className="h-3.5 w-3.5 text-sky-300"
                aria-hidden="true"
              />
              <span>Issues</span>
            </div>
            <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
              {project.openIssuesCount}
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-white/10 bg-[#090e1a] p-3.5">
          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <GitCommitHorizontal
                className="h-3.5 w-3.5 text-cyan-300"
                aria-hidden="true"
              />
              <span>Latest Commit</span>
            </span>
            {project.commitCount > 0 && (
              <span className="font-mono">
                {project.commitCount} recent commits
              </span>
            )}
          </div>
          <p className="mt-1.5 truncate font-mono text-xs text-sky-200">
            {project.latestCommitMessage ||
              'Repository metadata synced via GitHub API'}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>
          {blockedReason === 'xfo'
            ? 'Embedded preview blocked by site security headers (use Open Fullscreen).'
            : blockedReason === 'toggle'
              ? 'Viewing GitHub telemetry snapshot (switch to Live UI anytime).'
              : 'No homepage URL configured yet — showing GitHub repository telemetry.'}
        </span>
        <span className="font-mono">
          {formatPushedTimestamp(project.pushedAt)}
        </span>
      </div>
    </div>
  );
}

function ProjectRepoCard({
  project,
  index,
  activeTechFilter,
  onSelectTechFilter,
  globalArchitectureMode,
  globalArchitectureToggleSeq,
}: {
  project: DynamicProjectCardData;
  index: number;
  activeTechFilter: string | null;
  onSelectTechFilter: (tech: string | null) => void;
  globalArchitectureMode: boolean;
  globalArchitectureToggleSeq: number;
}) {
  const [previewMode, setPreviewMode] = useState<
    'iframe' | 'stats' | 'architecture'
  >(project.homepageUrl ? 'iframe' : 'stats');
  const [iframeErrored, setIframeErrored] = useState(false);

  useEffect(() => {
    setPreviewMode((current) =>
      current === 'architecture'
        ? 'architecture'
        : project.homepageUrl
          ? 'iframe'
          : 'stats'
    );
    setIframeErrored(false);
  }, [project.homepageUrl]);

  useEffect(() => {
    if (globalArchitectureToggleSeq === 0) return;
    setPreviewMode(
      globalArchitectureMode
        ? 'architecture'
        : project.homepageUrl
          ? 'iframe'
          : 'stats'
    );
  }, [globalArchitectureMode, globalArchitectureToggleSeq, project.homepageUrl]);

  const hasMatchingArchNode = useMemo(() => {
    if (!activeTechFilter) return false;
    return deriveProjectArchitecture(project).some((node) =>
      doesArchitectureNodeMatchTech(node, activeTechFilter)
    );
  }, [project, activeTechFilter]);

  const showLiveIframe =
    Boolean(project.homepageUrl) && previewMode === 'iframe' && !iframeErrored;
  const showArchitecture = previewMode === 'architecture';

  const fullscreenHref = project.homepageUrl || project.htmlUrl;
  const isFilteredHighlight = Boolean(activeTechFilter);
  const isBottomGroup =
    project.owner.toLowerCase() !== GITHUB_USERNAME.toLowerCase() ||
    Boolean(project.isFork);

  const toggleArchitecture = () => {
    setPreviewMode((prev) =>
      prev === 'architecture'
        ? project.homepageUrl
          ? 'iframe'
          : 'stats'
        : 'architecture'
    );
  };

  const enrichment = getRepoEnrichment(project.name);
  const achievementBadge =
    project.achievementBadge ?? enrichment.achievementBadge;
  const roleNote = project.roleNote ?? enrichment.roleNote;

  return (
    <SpotlightCard
      staggerIndex={index}
      data-testid={`project-card-${project.name}`}
      data-repo-group={isBottomGroup ? 'collaborative' : 'personal'}
      className={`glass-surface glass-surface-hover group grid grid-cols-1 items-stretch gap-8 rounded-2xl p-6 lg:grid-cols-12 lg:p-8 ${
        isFilteredHighlight
          ? 'border-cyan-400/45 shadow-[0_0_28px_-8px_rgba(34,211,238,0.26)]'
          : ''
      }`}
    >
      {/* Left Side: Automatically Populated Card Content */}
      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-semibold ${
                project.status === 'Shipped'
                  ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                  : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
              }`}
            >
              {project.status === 'Shipped' ? (
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Clock className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{project.status}</span>
            </span>

            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{project.year}</span>

            {isBottomGroup && (
              <>
                <span aria-hidden="true">·</span>
                <span
                  data-testid={`collab-badge-${project.name}`}
                  className="inline-flex items-center gap-1 rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[11px] font-medium text-cyan-200"
                >
                  <span>
                    {project.isCollaborative
                      ? `Collaborative Work · @${project.owner}`
                      : 'Collaborative Work · Fork'}
                  </span>
                </span>
              </>
            )}
          </div>

          {achievementBadge && (
            <div className="mt-2.5">
              <span
                data-testid={`achievement-badge-${project.name}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-semibold text-cyan-200"
              >
                <Trophy className="h-3 w-3 shrink-0 text-amber-300" aria-hidden="true" />
                <span>{achievementBadge}</span>
              </span>
            </div>
          )}

          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {project.name}
          </h3>

          <p className="mt-1 font-mono text-xs text-slate-400">
            {project.fullName}
          </p>

          {/* Clickable Tech Stack Badges (from language & topics) */}
          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.techBadges.map((badge) => {
              const isMatchedBadge =
                activeTechFilter?.toLowerCase() === badge.toLowerCase();
              return (
                <button
                  key={badge}
                  type="button"
                  onClick={() =>
                    onSelectTechFilter(isMatchedBadge ? null : badge)
                  }
                  className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    isMatchedBadge
                      ? 'border-cyan-400/55 bg-cyan-500/20 text-cyan-200'
                      : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40 hover:bg-white/10'
                  }`}
                >
                  {badge}
                </button>
              );
            })}
          </div>

          {roleNote && (
            <p
              data-testid={`role-note-${project.name}`}
              className="mt-3.5 inline-flex items-start gap-1.5 rounded-lg border border-sky-400/25 bg-sky-500/[0.08] px-2.5 py-1.5 text-xs font-medium text-sky-200"
            >
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
              <span>{roleNote}</span>
            </p>
          )}

          <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>

          {/* 3 Bullet Highlights derived from repo metadata & topics */}
          <ul className="mt-5 space-y-2 text-sm text-slate-300">
            {project.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-cyan-400"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Working Action Buttons */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          {project.homepageUrl ? (
            <a
              href={project.homepageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="No live homepage URL set on GitHub yet"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-semibold text-slate-500 whitespace-nowrap shrink-0 cursor-not-allowed opacity-60"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </button>
          )}

          <a
            href={project.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Code className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Source Code</span>
            <ExternalLink
              className="h-3 w-3 text-slate-400"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            data-testid={`arch-toggle-${project.name}`}
            aria-pressed={showArchitecture}
            onClick={toggleArchitecture}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              showArchitecture
                ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)]'
                : hasMatchingArchNode
                  ? 'border-cyan-400/40 bg-cyan-500/[0.09] text-cyan-200 hover:bg-cyan-500/20'
                  : 'border-white/15 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40 hover:bg-white/10'
            }`}
          >
            <Network className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>Architecture ↗</span>
          </button>
        </div>
      </div>

      {/* Right Side: Live Functioning UI Preview, Repo Stats Fallback, or Interactive Architecture Diagram */}
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label={`${project.name} preview mode`}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1"
          >
            {project.homepageUrl && (
              <button
                type="button"
                aria-pressed={showLiveIframe}
                onClick={() => {
                  setIframeErrored(false);
                  setPreviewMode('iframe');
                }}
                className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  showLiveIframe
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Live UI
              </button>
            )}

            <button
              type="button"
              aria-pressed={!showLiveIframe && !showArchitecture}
              onClick={() => setPreviewMode('stats')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                !showLiveIframe && !showArchitecture
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BarChart3 className="h-3 w-3" aria-hidden="true" />
              <span>Repo Stats</span>
            </button>

            <button
              type="button"
              aria-pressed={showArchitecture}
              onClick={() => setPreviewMode('architecture')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                showArchitecture
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Network className="h-3 w-3" aria-hidden="true" />
              <span>System Flow</span>
            </button>
          </div>

          <a
            href={fullscreenHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <Maximize2 className="h-3 w-3 text-cyan-300" aria-hidden="true" />
            <span>Open Fullscreen</span>
          </a>
        </div>

        {showArchitecture ? (
          <ProjectArchitectureDiagram
            project={project}
            activeTechFilter={activeTechFilter}
          />
        ) : showLiveIframe && project.homepageUrl ? (
          <>
            <ScaledLiveIframe
              url={project.homepageUrl}
              title={`${project.name} live deployment preview`}
              onIframeError={() => setIframeErrored(true)}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
              <span className="truncate font-mono">{project.homepageUrl}</span>
              <button
                type="button"
                onClick={() => setPreviewMode('stats')}
                className="text-cyan-300 hover:text-cyan-200 cursor-pointer shrink-0"
              >
                Blocked by X-Frame-Options? View Repo Stats →
              </button>
            </div>
          </>
        ) : (
          <RepoStatsFallbackPreview
            project={project}
            blockedReason={
              iframeErrored ? 'xfo' : project.homepageUrl ? 'toggle' : 'none'
            }
          />
        )}
      </div>
    </SpotlightCard>
  );
}

function ConceptProjectCard({
  concept,
  index,
  activeTechFilter,
  onSelectTechFilter,
  globalArchitectureMode,
  globalArchitectureToggleSeq,
}: {
  concept: ConceptProjectItem;
  index: number;
  activeTechFilter: string | null;
  onSelectTechFilter: (tech: string | null) => void;
  globalArchitectureMode: boolean;
  globalArchitectureToggleSeq: number;
}) {
  const [showArchitecture, setShowArchitecture] = useState(false);

  useEffect(() => {
    if (globalArchitectureToggleSeq === 0) return;
    setShowArchitecture(globalArchitectureMode);
  }, [globalArchitectureMode, globalArchitectureToggleSeq]);

  const conceptNodes = useMemo(() => getLandSafeArchitectureNodes(), []);

  return (
    <SpotlightCard
      staggerIndex={index}
      data-testid={`project-card-${concept.id}`}
      data-repo-group="personal"
      className={`glass-surface glass-surface-hover group grid grid-cols-1 items-stretch gap-8 rounded-2xl p-6 lg:grid-cols-12 lg:p-8 ${
        activeTechFilter
          ? 'border-cyan-400/45 shadow-[0_0_28px_-8px_rgba(34,211,238,0.26)]'
          : ''
      }`}
    >
      <div className="flex flex-col justify-between lg:col-span-5">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 font-semibold text-cyan-200">
              <Award className="h-3 w-3" aria-hidden="true" />
              <span>{concept.badge}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{concept.year}</span>
            <span aria-hidden="true">·</span>
            <span className="text-sky-300 font-medium">{concept.eventTag}</span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {concept.name}
          </h3>

          <p className="mt-1 font-mono text-xs text-slate-400">
            Smart India Hackathon · Geospatial Early-Warning Concept
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {concept.techBadges.map((badge) => {
              const isMatchedBadge =
                activeTechFilter?.toLowerCase() === badge.toLowerCase();
              return (
                <button
                  key={badge}
                  type="button"
                  onClick={() =>
                    onSelectTechFilter(isMatchedBadge ? null : badge)
                  }
                  className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium transition-colors cursor-pointer ${
                    isMatchedBadge
                      ? 'border-cyan-400/55 bg-cyan-500/20 text-cyan-200'
                      : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40 hover:bg-white/10'
                  }`}
                >
                  {badge}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {concept.description}
          </p>

          <ul className="mt-5 space-y-2 text-sm text-slate-300">
            {concept.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-cyan-400"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-testid={`arch-toggle-${concept.id}`}
            aria-pressed={showArchitecture}
            onClick={() => setShowArchitecture((prev) => !prev)}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              showArchitecture
                ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)]'
                : 'border-cyan-400/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400/60 hover:bg-cyan-500/20'
            }`}
          >
            <Network className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>Architecture ↗</span>
          </button>
        </div>
      </div>

      {/* Right Side: Geospatial Concept Blueprint OR Interactive System Flow */}
      <div className="flex min-w-0 flex-col gap-3 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            role="group"
            aria-label={`${concept.name} view mode`}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1"
          >
            <button
              type="button"
              aria-pressed={!showArchitecture}
              onClick={() => setShowArchitecture(false)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                !showArchitecture
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Compass className="h-3 w-3" aria-hidden="true" />
              <span>Geospatial Concept</span>
            </button>

            <button
              type="button"
              aria-pressed={showArchitecture}
              onClick={() => setShowArchitecture(true)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                showArchitecture
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Network className="h-3 w-3" aria-hidden="true" />
              <span>System Flow</span>
            </button>
          </div>

          <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-cyan-200">
            SIH Concept Blueprint
          </span>
        </div>

        {showArchitecture ? (
          <ProjectArchitectureDiagram
            customNodes={conceptNodes}
            diagramId={concept.id}
            diagramName={concept.name}
            activeTechFilter={activeTechFilter}
          />
        ) : (
          <div
            data-testid="landsafe-geospatial-preview"
            className="flex min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl border border-cyan-400/20 bg-[#060a13] p-5 sm:aspect-[16/10]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 72% 38%, rgba(34, 211, 238, 0.11), transparent 52%), linear-gradient(to right, rgba(148, 163, 184, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.04) 1px, transparent 1px)',
              backgroundSize: '100% 100%, 30px 30px, 30px 30px',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
                <MapPin className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>{concept.telemetryLabels.region}</span>
              </div>
              <span className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-200">
                {concept.telemetryLabels.geospatialEngine}
              </span>
            </div>

            <div className="my-auto grid grid-cols-1 gap-3 py-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-cyan-300">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Folium Mapping</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-white">
                  NER Corridor Polygons
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Interactive terrain overlays &amp; elevation contours
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AI Risk Engine</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-white">
                  {concept.telemetryLabels.pipeline}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Slope stability &amp; rainfall threshold scoring
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-amber-300">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Early Warning</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-white">
                  Tiered Zone Alerts
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Localized hazard advisories for high-risk districts
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3 text-[11px] text-slate-400">
              <span>Smart India Hackathon Concept · Data Science &amp; IoT</span>
              <span className="font-mono text-cyan-300">
                Python · Folium · Geospatial AI
              </span>
            </div>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}

export function ProjectsSection({
  projects,
  activeTechFilter,
  onSelectTechFilter,
  globalArchitectureMode,
  globalArchitectureToggleSeq,
  syncing,
  lastSyncedAt,
  syncStatusLabel,
  onSyncLive,
}: ProjectsSectionProps) {
  const orderedProjects = sortProjectCardsForDisplay(
    filterProjectsByTech(projects, activeTechFilter)
  );
  const personalProjects = orderedProjects.filter(isPersonalProjectCard);
  const collaborativeProjects = orderedProjects.filter(
    (p) => !isPersonalProjectCard(p)
  );

  const visibleConcepts = CONCEPT_PROJECTS.filter((concept) =>
    matchesConceptTechFilter(
      concept.name,
      concept.techBadges,
      concept.description,
      activeTechFilter
    )
  );
  const totalRenderedCount = orderedProjects.length + visibleConcepts.length;
  const totalPortfolioCount = projects.length + CONCEPT_PROJECTS.length;

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-white/10 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-sky-300">
              Featured Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Live public builds from @{GITHUB_USERNAME} &amp; collaborators
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Dynamically synced from GitHub with embedded live UI previews,
              hackathon concepts like LandSafe NER, and interactive Architecture
              ↗ system diagrams.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="text-xs text-slate-400">
              {syncStatusLabel}
              {lastSyncedAt
                ? ` · ${new Intl.DateTimeFormat('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  }).format(new Date(lastSyncedAt))}`
                : ''}
            </span>

            <button
              type="button"
              onClick={onSyncLive}
              disabled={syncing}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{syncing ? 'Syncing...' : 'Sync Live'}</span>
            </button>
          </div>
        </div>

        {/* Active Tech Filter Banner */}
        {activeTechFilter && (
          <div
            data-testid="active-project-filter-bar"
            className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-400/35 bg-cyan-500/[0.08] px-4 py-3 text-xs"
          >
            <div className="flex flex-wrap items-center gap-2 text-slate-200">
              <Filter className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              <span>Filtered by technology:</span>
              <span className="rounded-md border border-cyan-400/35 bg-cyan-500/15 px-2 py-0.5 font-mono font-semibold text-cyan-200">
                {activeTechFilter}
              </span>
              <span className="text-slate-400">
                Showing {totalRenderedCount} of {totalPortfolioCount} projects
              </span>
            </div>

            <button
              type="button"
              data-testid="projects-show-all-button"
              onClick={() => onSelectTechFilter(null)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 cursor-pointer shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show All</span>
            </button>
          </div>
        )}

        <div data-testid="projects-card-list" className="mt-10 space-y-6">
          {totalRenderedCount > 0 ? (
            <>
              {personalProjects.map((project, index) => (
                <ProjectRepoCard
                  key={project.id}
                  project={project}
                  index={index}
                  activeTechFilter={activeTechFilter}
                  onSelectTechFilter={onSelectTechFilter}
                  globalArchitectureMode={globalArchitectureMode}
                  globalArchitectureToggleSeq={globalArchitectureToggleSeq}
                />
              ))}

              {visibleConcepts.map((concept, index) => (
                <ConceptProjectCard
                  key={concept.id}
                  concept={concept}
                  index={personalProjects.length + index}
                  activeTechFilter={activeTechFilter}
                  onSelectTechFilter={onSelectTechFilter}
                  globalArchitectureMode={globalArchitectureMode}
                  globalArchitectureToggleSeq={globalArchitectureToggleSeq}
                />
              ))}

              {collaborativeProjects.length > 0 && (
                <>
                  <div
                    data-testid="collaborative-work-divider"
                    className="flex items-center gap-4 pt-4"
                  >
                    <div
                      aria-hidden="true"
                      className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-white/10"
                    />
                    <span className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-500/[0.06] px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-cyan-200">
                      Collaborative Work
                    </span>
                    <div
                      aria-hidden="true"
                      className="h-px flex-1 bg-gradient-to-l from-transparent via-white/15 to-white/10"
                    />
                  </div>

                  {collaborativeProjects.map((project, index) => (
                    <ProjectRepoCard
                      key={project.id}
                      project={project}
                      index={personalProjects.length + visibleConcepts.length + index}
                      activeTechFilter={activeTechFilter}
                      onSelectTechFilter={onSelectTechFilter}
                      globalArchitectureMode={globalArchitectureMode}
                      globalArchitectureToggleSeq={globalArchitectureToggleSeq}
                    />
                  ))}
                </>
              )}
            </>
          ) : (
            <div
              data-testid="projects-empty-filter"
              className="glass-surface flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center"
            >
              <p className="font-display text-lg font-semibold text-white">
                No projects match &ldquo;{activeTechFilter}&rdquo;
              </p>
              <p className="mt-1.5 max-w-md text-sm text-slate-400">
                Some foundational tools like C, Java, and Linux are part of my
                coursework and local workflows rather than standalone web
                repositories yet.
              </p>
              <button
                type="button"
                onClick={() => onSelectTechFilter(null)}
                className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Show All</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
