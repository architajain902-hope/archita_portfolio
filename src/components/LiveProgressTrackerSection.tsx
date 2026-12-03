import {
  Activity,
  ExternalLink,
  GitCommitHorizontal,
  Globe,
  Move,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  FEATURED_TRACKER_SPECS,
  GITHUB_USERNAME,
  clampNodePosition,
  formatPushedTimestamp,
  type TrackerProjectNode,
} from '../utils/githubTracker';
import { SpotlightCard } from './SpotlightCard';

interface LiveProgressTrackerSectionProps {
  nodes: TrackerProjectNode[];
  syncing: boolean;
  lastSyncedAt: number | null;
  syncStatusLabel: string;
  onSyncLive: () => void;
}

type PositionMap = Record<string, { xPct: number; yPct: number }>;

const MOBILE_DEFAULT_POSITIONS: PositionMap = {
  earthjukebox: { xPct: 24, yPct: 21 },
  neonorbit: { xPct: 76, yPct: 21 },
  studytrack: { xPct: 50, yPct: 48 },
  angrybird: { xPct: 24, yPct: 76 },
  staledetector: { xPct: 76, yPct: 76 },
};

function getDefaultPositions(isCompact = false): PositionMap {
  if (isCompact) {
    return Object.fromEntries(
      Object.entries(MOBILE_DEFAULT_POSITIONS).map(([k, v]) => [k, { ...v }])
    );
  }
  const map: PositionMap = {};
  for (const spec of FEATURED_TRACKER_SPECS) {
    map[spec.key] = { ...spec.defaultPosition };
  }
  return map;
}

const CONSTELLATION_EDGES: [string, string][] = [
  ['earthjukebox', 'neonorbit'],
  ['neonorbit', 'studytrack'],
  ['earthjukebox', 'angrybird'],
  ['angrybird', 'staledetector'],
  ['studytrack', 'staledetector'],
  ['neonorbit', 'angrybird'],
  ['neonorbit', 'staledetector'],
];

const RING_RADIUS = 54;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export function LiveProgressTrackerSection({
  nodes,
  syncing,
  lastSyncedAt,
  syncStatusLabel,
  onSyncLive,
}: LiveProgressTrackerSectionProps) {
  const [positions, setPositions] = useState<PositionMap>(() =>
    getDefaultPositions(
      typeof window !== 'undefined' && window.innerWidth < 640
    )
  );
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [draggingKey, setDraggingKey] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);
  const hasDraggedRef = useRef(false);
  const dragStateRef = useRef<{
    key: string;
    pointerId: number;
    startClientX: number;
    startClientY: number;
    hasMoved: boolean;
  } | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (!hasDraggedRef.current) {
        setPositions(getDefaultPositions(window.innerWidth < 640));
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePointerDown = (
    key: string,
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStateRef.current = {
      key,
      pointerId: event.pointerId,
      startClientX: event.clientX,
      startClientY: event.clientY,
      hasMoved: false,
    };
    setDraggingKey(key);
  };

  const handlePointerMove = (
    key: string,
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    const drag = dragStateRef.current;
    if (!drag || drag.key !== key || drag.pointerId !== event.pointerId) {
      return;
    }

    const dx = event.clientX - drag.startClientX;
    const dy = event.clientY - drag.startClientY;
    if (!drag.hasMoved && Math.hypot(dx, dy) >= 6) {
      drag.hasMoved = true;
    }

    if (!drag.hasMoved || !canvasRef.current) {
      return;
    }

    hasDraggedRef.current = true;
    const rect = canvasRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const rawXPct = ((event.clientX - rect.left) / rect.width) * 100;
    const rawYPct = ((event.clientY - rect.top) / rect.height) * 100;
    const clamped = clampNodePosition(rawXPct, rawYPct);

    setPositions((prev) => ({
      ...prev,
      [key]: clamped,
    }));
  };

  const handlePointerUp = (
    key: string,
    event: ReactPointerEvent<HTMLButtonElement>
  ) => {
    const drag = dragStateRef.current;
    if (!drag || drag.key !== key || drag.pointerId !== event.pointerId) {
      return;
    }

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    const wasClick = !drag.hasMoved;
    dragStateRef.current = null;
    setDraggingKey(null);

    if (wasClick) {
      setSelectedKey((prev) => (prev === key ? null : key));
    }
  };

  const selectedNode = nodes.find((n) => n.key === selectedKey) ?? null;

  return (
    <section
      id="tracker"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="text-sm font-medium text-sky-300">
                Live Project Progress Tracker
              </p>
              <span
                data-testid="auto-synced-badge"
                className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200"
              >
                <Activity className="h-3 w-3 text-sky-300" aria-hidden="true" />
                <span>Auto-Synced via GitHub Activity</span>
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Interactive GitHub build constellation
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Drag any circular node to rearrange the constellation, or click a
              node to inspect live commit velocity, deployment links, and
              auto-calculated completion rings across{' '}
              <a
                href={`https://github.com/${GITHUB_USERNAME}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-200"
              >
                @{GITHUB_USERNAME}
              </a>{' '}
              &amp; collaborator builds.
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
              onClick={() => {
                hasDraggedRef.current = false;
                setPositions(
                  getDefaultPositions(
                    typeof window !== 'undefined' && window.innerWidth < 640
                  )
                );
              }}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-cyan-400/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Layout</span>
            </button>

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

        {/* Interactive Constellation Canvas */}
        <div
          ref={canvasRef}
          data-testid="constellation-canvas"
          className="relative mt-8 h-[460px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050810] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1),0_0_28px_-6px_rgba(34,211,238,0.25)] sm:h-[500px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ambient-grid opacity-75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[320px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.07] blur-[100px]"
          />

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {CONSTELLATION_EDGES.map(([fromKey, toKey]) => {
              const from = positions[fromKey];
              const to = positions[toKey];
              if (!from || !to) return null;
              const isHighlighted =
                selectedKey === fromKey || selectedKey === toKey;
              return (
                <line
                  key={`${fromKey}-${toKey}`}
                  x1={`${from.xPct}%`}
                  y1={`${from.yPct}%`}
                  x2={`${to.xPct}%`}
                  y2={`${to.yPct}%`}
                  stroke={
                    isHighlighted
                      ? 'rgba(56, 189, 248, 0.35)'
                      : 'rgba(148, 163, 184, 0.14)'
                  }
                  strokeWidth={isHighlighted ? 1.5 : 1}
                  strokeDasharray="4 4"
                />
              );
            })}
          </svg>

          {nodes.map((node) => {
            const pos = positions[node.key] ?? node.defaultPosition;
            const isSelected = selectedKey === node.key;
            const isDragging = draggingKey === node.key;
            const dashOffset =
              RING_CIRCUMFERENCE * (1 - node.progress / 100);

            return (
              <button
                key={node.key}
                type="button"
                data-testid={`tracker-node-${node.key}`}
                aria-label={`Inspect ${node.displayName} progress (${node.progress}%)`}
                aria-pressed={isSelected}
                onPointerDown={(e) => handlePointerDown(node.key, e)}
                onPointerMove={(e) => handlePointerMove(node.key, e)}
                onPointerUp={(e) => handlePointerUp(node.key, e)}
                onPointerCancel={(e) => handlePointerUp(node.key, e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedKey((prev) =>
                      prev === node.key ? null : node.key
                    );
                  }
                }}
                style={{
                  left: `${pos.xPct}%`,
                  top: `${pos.yPct}%`,
                }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 touch-none select-none rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                  isDragging
                    ? 'z-30 scale-105 cursor-grabbing'
                    : isSelected
                      ? 'z-20 scale-[1.03] cursor-grab'
                      : 'z-10 cursor-grab hover:scale-[1.03]'
                } transition-transform duration-150`}
              >
                <div
                  className={`relative flex h-[100px] w-[100px] flex-col items-center justify-center rounded-full backdrop-blur-xl transition-all duration-300 sm:h-[142px] sm:w-[142px] ${
                    isSelected
                      ? 'bg-[#0e1729]/95 shadow-[0_0_32px_-6px_rgba(34,211,238,0.5)]'
                      : 'bg-[#0b101d]/90 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] group-hover:shadow-[0_0_26px_-6px_rgba(34,211,238,0.38)]'
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 120"
                    className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.08)"
                      strokeWidth="4"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r={RING_RADIUS}
                      fill="none"
                      stroke={isSelected ? '#7dd3fc' : '#38bdf8'}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={dashOffset}
                      style={{
                        transition:
                          'stroke-dashoffset 650ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center px-2.5 text-center">
                    {node.isActive && (
                      <div className="mb-1 inline-flex items-center gap-1.5">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.95)]"
                        />
                        <span className="text-[10px] font-semibold text-emerald-300">
                          Active
                        </span>
                      </div>
                    )}

                    <span className="max-w-[82px] truncate font-display text-xs font-semibold tracking-tight text-white sm:max-w-[112px] sm:text-sm">
                      {node.displayName}
                    </span>

                    <span className="mt-0.5 font-mono text-xs font-semibold tabular-nums text-sky-300 sm:text-sm">
                      {node.progress}%
                    </span>

                    <span className="mt-0.5 hidden text-[10px] text-slate-400 sm:block">
                      {node.language}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}

          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Move className="h-3 w-3 text-sky-300" aria-hidden="true" />
              <span>Drag circles to rearrange · Click to inspect commits</span>
            </span>
            <span className="hidden sm:inline font-mono">
              5 tracked repositories
            </span>
          </div>
        </div>

        {/* Live Commit Feed & Inspector Card */}
        {selectedNode && (
          <SpotlightCard className="glass-surface glass-surface-hover animate-panel-enter mt-6 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.28)] sm:p-7">
            <div data-testid="tracker-inspector-card">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                    {selectedNode.isActive ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.95)]"
                        />
                        <span>Active (pushed within 7d)</span>
                      </span>
                    ) : (
                      <span className="font-medium text-sky-300">
                        {selectedNode.progressMethod === 'topic'
                          ? 'Topic Override (progress-XX)'
                          : selectedNode.source === 'live'
                            ? 'Auto-Synced via GitHub Activity'
                            : 'Cached Fallback'}
                      </span>
                    )}
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-slate-400">
                      {selectedNode.fullName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedNode.language}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-sky-300">
                      {selectedNode.progress}% Complete
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                    {selectedNode.displayName}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedNode.homepageUrl && (
                    <a
                      href={selectedNode.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="inspector-live-deployment-link"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-400/10 px-3.5 py-2 text-xs font-semibold text-sky-200 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Deployment</span>
                    </a>
                  )}

                  <a
                    href={selectedNode.htmlUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                  >
                    <span>View on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedKey(null)}
                    aria-label="Close project inspector card"
                    className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <p className="text-xs font-medium text-slate-400">
                    Description
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                    {selectedNode.description}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs text-slate-400">
                    <p>
                      Last pushed:{' '}
                      <span className="font-mono text-slate-200">
                        {formatPushedTimestamp(selectedNode.pushedAt)}
                      </span>
                    </p>
                    <p>
                      Live deployment:{' '}
                      {selectedNode.homepageUrl ? (
                        <a
                          href={selectedNode.homepageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-sky-300 underline decoration-sky-400/40 underline-offset-4 hover:text-sky-200"
                        >
                          {selectedNode.homepageUrl}
                        </a>
                      ) : (
                        <span className="text-slate-500">
                          No deployment URL configured on GitHub
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="rounded-xl border border-white/10 bg-[#060910] p-4">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-400">
                      <span className="inline-flex items-center gap-2">
                        <GitCommitHorizontal
                          className="h-4 w-4 text-sky-300"
                          aria-hidden="true"
                        />
                        <span>Latest Commit Message</span>
                      </span>
                      {selectedNode.source === 'live' && (
                        <span className="font-mono text-[11px] text-slate-400">
                          {selectedNode.commitCount} fetched commit
                          {selectedNode.commitCount === 1 ? '' : 's'}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-sky-200">
                      {selectedNode.latestCommitMessage}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        )}
      </div>
    </section>
  );
}
