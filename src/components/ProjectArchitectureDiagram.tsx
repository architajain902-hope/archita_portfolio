import { Cpu, Database, Globe, Monitor, Network, X } from 'lucide-react';
import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  deriveProjectArchitecture,
  doesArchitectureNodeMatchTech,
  type ArchitectureNodeId,
  type ArchitectureNodeSpec,
  type DynamicProjectCardData,
} from '../utils/githubTracker';

interface ProjectArchitectureDiagramProps {
  project?: DynamicProjectCardData;
  customNodes?: ArchitectureNodeSpec[];
  diagramId?: string;
  diagramName?: string;
  activeTechFilter: string | null;
}

const NODE_ICONS: Record<ArchitectureNodeId, ReactNode> = {
  client: <Monitor className="h-4 w-4 text-cyan-300" aria-hidden="true" />,
  logic: <Cpu className="h-4 w-4 text-sky-300" aria-hidden="true" />,
  data: <Database className="h-4 w-4 text-emerald-300" aria-hidden="true" />,
  deploy: <Globe className="h-4 w-4 text-cyan-200" aria-hidden="true" />,
};

function AnimatedFlowConnector({ highlighted }: { highlighted: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="hidden items-center justify-center sm:flex"
    >
      <svg
        viewBox="0 0 36 16"
        className="h-4 w-7 overflow-visible"
        fill="none"
      >
        <line
          x1="0"
          y1="8"
          x2="28"
          y2="8"
          stroke={highlighted ? 'rgba(34,211,238,0.85)' : 'rgba(56,189,248,0.45)'}
          strokeWidth="1.75"
          className="animate-flow-dash"
        />
        <polygon
          points="27,4 35,8 27,12"
          fill={highlighted ? '#22d3ee' : '#38bdf8'}
        />
      </svg>
    </div>
  );
}

export function ProjectArchitectureDiagram({
  project,
  customNodes,
  diagramId,
  diagramName,
  activeTechFilter,
}: ProjectArchitectureDiagramProps) {
  const resolvedId = diagramId ?? project?.id ?? 'project';
  const resolvedName = diagramName ?? project?.name ?? 'Project';

  const nodes = useMemo(() => {
    if (customNodes && customNodes.length > 0) {
      return customNodes;
    }
    if (project) {
      return deriveProjectArchitecture(project);
    }
    return [];
  }, [customNodes, project]);

  const [selectedNodeId, setSelectedNodeId] =
    useState<ArchitectureNodeId | null>(null);

  useEffect(() => {
    setSelectedNodeId(null);
  }, [resolvedId]);

  const selectedNode =
    nodes.find((node) => node.id === selectedNodeId) ?? null;

  return (
    <div
      data-testid={`architecture-diagram-${resolvedName}`}
      className="animate-panel-enter flex min-h-[300px] w-full flex-col justify-between overflow-hidden rounded-xl border border-cyan-400/25 bg-[#050912] p-4 sm:aspect-[16/10] sm:p-5"
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.08), transparent 60%), linear-gradient(to right, rgba(148, 163, 184, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.04) 1px, transparent 1px)',
        backgroundSize: '100% 100%, 28px 28px, 28px 28px',
      }}
    >
      {/* Diagram Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
        <div className="flex items-center gap-2 text-xs">
          <Network className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          <span className="font-display font-semibold text-white">
            System Architecture
          </span>
          <span className="font-mono text-[11px] text-slate-400">
            · {resolvedName}
          </span>
        </div>

        <span className="font-mono text-[11px] text-cyan-300">
          {activeTechFilter
            ? `Highlighting: ${activeTechFilter}`
            : 'Click any node to inspect'}
        </span>
      </div>

      {/* 4-Stage Interactive Node Flow */}
      <div className="my-auto grid grid-cols-1 gap-2.5 py-4 sm:grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] sm:items-stretch sm:gap-1">
        {nodes.map((node, index) => {
          const isSelected = selectedNodeId === node.id;
          const isTechHighlighted = doesArchitectureNodeMatchTech(
            node,
            activeTechFilter
          );

          return (
            <Fragment key={node.id}>
              <button
                type="button"
                data-testid={`arch-node-${resolvedName}-${node.id}`}
                data-highlighted={isTechHighlighted ? 'true' : 'false'}
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedNodeId((prev) =>
                    prev === node.id ? null : node.id
                  )
                }
                className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isSelected
                    ? 'border-cyan-400 bg-cyan-500/15 shadow-[0_0_20px_-4px_rgba(34,211,238,0.45)]'
                    : isTechHighlighted
                      ? 'border-cyan-400/70 bg-cyan-500/[0.11] shadow-[0_0_18px_-6px_rgba(34,211,238,0.38)]'
                      : 'border-white/12 bg-[#0b111e]/90 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:bg-[#0f1728]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {node.stageLabel}
                    </span>
                    {NODE_ICONS[node.id]}
                  </div>

                  <p className="mt-2 font-display text-xs font-semibold leading-snug text-white">
                    {node.title}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-slate-400">
                    {node.subtitle}
                  </p>
                </div>

                {isTechHighlighted && (
                  <span className="mt-2.5 inline-block rounded border border-cyan-400/40 bg-cyan-400/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-cyan-200">
                    Matched Tech
                  </span>
                )}
              </button>

              {index < nodes.length - 1 && (
                <AnimatedFlowConnector
                  highlighted={
                    isTechHighlighted ||
                    doesArchitectureNodeMatchTech(
                      nodes[index + 1],
                      activeTechFilter
                    )
                  }
                />
              )}
            </Fragment>
          );
        })}
      </div>

      {/* Node Inspector Tooltip / Footer */}
      {selectedNode ? (
        <div
          data-testid={`arch-tooltip-${resolvedName}`}
          role="region"
          aria-label={`${selectedNode.title} technical role`}
          className="animate-panel-enter rounded-xl border border-cyan-400/35 bg-[#0a1324]/95 px-3.5 py-3 shadow-[0_10px_30px_-10px_rgba(34,211,238,0.28)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                  {selectedNode.stageLabel}
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <h4 className="font-display text-xs font-semibold text-white">
                  {selectedNode.title}
                </h4>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {selectedNode.roleDescription}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedNodeId(null)}
              aria-label="Close architecture node details"
              className="rounded-md border border-white/10 bg-white/[0.04] p-1 text-slate-400 transition-colors hover:text-white cursor-pointer shrink-0"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[11px] text-slate-400">
          <span>
            Data flow: Client UI → Logic Layer → Data / AI → Deployment
          </span>
          <span className="font-mono text-slate-300">
            Select a node for role details
          </span>
        </div>
      )}
    </div>
  );
}
