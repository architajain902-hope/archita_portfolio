import {
  ArrowDownRight,
  Atom,
  Award,
  Check,
  Code2,
  Cpu,
  Database,
  Filter,
  Network,
  Sparkles,
  Terminal,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { SKILL_CLUSTERS, TECH_STACK } from '../data/portfolioData';
import {
  extractFilterableRepoTechs,
  filterProjectsByTech,
  type DynamicProjectCardData,
} from '../utils/githubTracker';
import { filterTechStack, type TechCategory } from '../utils/portfolioLogic';
import { SpotlightCard } from './SpotlightCard';

interface TechStackSectionProps {
  projects: DynamicProjectCardData[];
  activeTechFilter: string | null;
  onFilterByTech: (tech: string) => void;
  onClearTechFilter: () => void;
}

const CATEGORY_FILTERS: { id: TechCategory; label: string }[] = [
  { id: 'all', label: 'All Stack' },
  { id: 'web', label: 'Web & Frontend' },
  { id: 'programming', label: 'Programming' },
  { id: 'ai-data', label: 'AI, Data & Tools' },
  { id: 'systems', label: 'Systems & Core' },
  { id: 'leadership', label: 'Leadership' },
];

const TECH_ICONS: Record<string, ReactNode> = {
  react: <Atom className="h-5 w-5 text-sky-300" aria-hidden="true" />,
  vite: <Zap className="h-5 w-5 text-sky-300" aria-hidden="true" />,
  supabase: <Database className="h-5 w-5 text-sky-300" aria-hidden="true" />,
  python: <Code2 className="h-5 w-5 text-cyan-300" aria-hidden="true" />,
  'google-ai-studio': (
    <Sparkles className="h-5 w-5 text-sky-300" aria-hidden="true" />
  ),
  'c-lang': <Cpu className="h-5 w-5 text-sky-300" aria-hidden="true" />,
  linux: <Terminal className="h-5 w-5 text-sky-300" aria-hidden="true" />,
};

const CLUSTER_ICONS: Record<string, ReactNode> = {
  'programming-cluster': (
    <Code2 className="h-4 w-4 text-cyan-300" aria-hidden="true" />
  ),
  'ai-tools-cluster': (
    <Wrench className="h-4 w-4 text-sky-300" aria-hidden="true" />
  ),
  'leadership-cluster': (
    <Award className="h-4 w-4 text-emerald-300" aria-hidden="true" />
  ),
};

const BENTO_ALL_ORDER = [
  'react',
  'supabase',
  'vite',
  'python',
  'google-ai-studio',
  'c-lang',
  'linux',
];

export function TechStackSection({
  projects,
  activeTechFilter,
  onFilterByTech,
  onClearTechFilter,
}: TechStackSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<TechCategory>('all');
  const filteredItems = filterTechStack(TECH_STACK, selectedCategory);
  const visibleItems =
    selectedCategory === 'all'
      ? [...filteredItems].sort(
          (a, b) =>
            BENTO_ALL_ORDER.indexOf(a.id) - BENTO_ALL_ORDER.indexOf(b.id)
        )
      : filteredItems;

  const visibleClusters =
    selectedCategory === 'all'
      ? SKILL_CLUSTERS
      : SKILL_CLUSTERS.filter((c) => c.category === selectedCategory);

  const repoTechBadges = extractFilterableRepoTechs(projects).filter((badge) => {
    const lower = badge.trim().toLowerCase();
    return (
      lower !== 'javascript' &&
      lower !== 'typescript' &&
      lower !== 'javascript/typescript'
    );
  });
  const enhancedFilterBadges = [...repoTechBadges];
  for (const extra of ['Python', 'Folium']) {
    if (
      !enhancedFilterBadges.some(
        (badge) => badge.toLowerCase() === extra.toLowerCase()
      )
    ) {
      enhancedFilterBadges.push(extra);
    }
  }

  const activeMatchRepos = activeTechFilter
    ? filterProjectsByTech(projects, activeTechFilter)
    : [];

  return (
    <section
      id="stack"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-sky-300">
              Stack &amp; Skills Matrix
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Web engineering, AI/Data tooling, systems &amp; leadership
            </h2>
            <p className="mt-2.5 text-sm text-slate-400">
              Click any technology cell or skill tag to filter matching projects
              and highlight connected architecture nodes.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter technology stack by category"
            className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] p-1"
          >
            {CATEGORY_FILTERS.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  aria-pressed={isActive}
                  className={`rounded-lg px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Core Engineering Bento Stack Matrix */}
        {visibleItems.length > 0 && (
          <div
            data-testid="tech-stack-grid"
            className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12"
          >
            {visibleItems.map((tech, idx) => {
              const matchedRepos = filterProjectsByTech(projects, tech.name);
              const extraConceptMatch =
                tech.id === 'python' || tech.id === 'google-ai-studio' ? 1 : 0;
              const matchCount = matchedRepos.length + extraConceptMatch;
              const isSelected =
                activeTechFilter?.toLowerCase() === tech.name.toLowerCase();

              const isTopRowFeatured =
                selectedCategory === 'all' &&
                (tech.id === 'react' || tech.id === 'supabase');
              const isBottomRowPair =
                selectedCategory === 'all' &&
                (tech.id === 'c-lang' || tech.id === 'linux');
              const mdSpanClass =
                selectedCategory === 'all' && idx === 0
                  ? 'md:col-span-6'
                  : 'md:col-span-3';
              const colSpanClass =
                selectedCategory !== 'all'
                  ? visibleItems.length === 1
                    ? 'md:col-span-6 lg:col-span-12'
                    : 'md:col-span-3 lg:col-span-6'
                  : isTopRowFeatured || isBottomRowPair
                    ? `${mdSpanClass} lg:col-span-6`
                    : `${mdSpanClass} lg:col-span-4`;

              return (
                <SpotlightCard
                  key={tech.id}
                  staggerIndex={idx}
                  className={`rounded-2xl ${colSpanClass}`}
                >
                  <button
                    type="button"
                    data-testid={`tech-card-${tech.id}`}
                    aria-pressed={isSelected}
                    onClick={() => onFilterByTech(tech.name)}
                    className={`glass-surface glass-surface-hover group flex h-full w-full flex-col justify-between rounded-2xl p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400/60 bg-cyan-500/[0.08] shadow-[0_0_26px_-6px_rgba(34,211,238,0.34)]'
                        : ''
                    }`}
                  >
                    <div className="w-full">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                          {tech.categoryLabel}
                        </span>
                        <span className="font-mono text-[10px] tabular-nums text-slate-500">
                          0{idx + 1}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-colors group-hover:border-cyan-400/35">
                          {TECH_ICONS[tech.id]}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-semibold tracking-tight text-white sm:text-lg">
                            {tech.name}
                          </h3>
                          <p className="truncate text-[11px] text-slate-400">
                            {tech.role}
                          </p>
                        </div>
                      </div>

                      <p className="mt-3.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                        {tech.summary}
                      </p>

                      {isTopRowFeatured && matchedRepos.length > 0 && (
                        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                          {matchedRepos.slice(0, 3).map((repo) => (
                            <span
                              key={repo.id}
                              className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                            >
                              <Network
                                className="h-2.5 w-2.5 text-cyan-300"
                                aria-hidden="true"
                              />
                              <span>{repo.name}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex w-full items-center justify-between border-t border-white/[0.08] pt-3 text-xs">
                      <span className="font-mono text-[11px] tabular-nums text-slate-400">
                        {matchCount} {matchCount === 1 ? 'project' : 'projects'}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium transition-colors ${
                          isSelected
                            ? 'text-cyan-300'
                            : 'text-sky-300 group-hover:text-cyan-200'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Nodes Highlighted</span>
                          </>
                        ) : (
                          <>
                            <span>Filter &amp; highlight</span>
                            <ArrowDownRight
                              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </span>
                    </div>
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        )}

        {/* Merged Programming, AI/Data Tools & Leadership Bento Clusters */}
        {visibleClusters.length > 0 && (
          <div
            data-testid="skill-clusters-grid"
            className={`mt-5 grid grid-cols-1 gap-4 ${
              visibleClusters.length === 1
                ? 'lg:grid-cols-1'
                : visibleClusters.length === 2
                  ? 'lg:grid-cols-2'
                  : 'lg:grid-cols-3'
            }`}
          >
            {visibleClusters.map((cluster, idx) => (
              <SpotlightCard
                key={cluster.id}
                staggerIndex={idx + 2}
                data-testid={`skill-cluster-${cluster.id}`}
                className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                      {CLUSTER_ICONS[cluster.id]}
                      <span>{cluster.categoryLabel}</span>
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-slate-500">
                      {cluster.skills.length} skills
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-lg font-semibold tracking-tight text-white">
                    {cluster.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {cluster.subtitle}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {cluster.skills.map((skill) => {
                      const isActive =
                        Boolean(skill.filterKey) &&
                        activeTechFilter?.toLowerCase() ===
                          skill.filterKey?.toLowerCase();

                      if (skill.filterKey) {
                        return (
                          <button
                            key={skill.label}
                            type="button"
                            onClick={() => onFilterByTech(skill.filterKey!)}
                            aria-pressed={isActive}
                            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                              isActive
                                ? 'border-cyan-400/60 bg-sky-500 text-slate-950 font-semibold'
                                : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/45 hover:bg-cyan-500/10 hover:text-white'
                            }`}
                          >
                            {skill.label}
                          </button>
                        );
                      }

                      return (
                        <span
                          key={skill.label}
                          className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {skill.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}

        {/* Clickable Repository & Architecture Filter Strip */}
        {enhancedFilterBadges.length > 0 && (
          <SpotlightCard
            staggerIndex={4}
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0b0f18]/75 px-5 py-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
                <Filter className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                <span>Filter projects &amp; architecture nodes:</span>
              </span>
              {enhancedFilterBadges.map((badge) => {
                const isSelected =
                  activeTechFilter?.toLowerCase() === badge.toLowerCase();
                const count =
                  filterProjectsByTech(projects, badge).length +
                  (badge === 'Python' || badge === 'Folium' || badge === 'AI'
                    ? 1
                    : 0);
                return (
                  <button
                    key={badge}
                    type="button"
                    data-testid={`stack-badge-${badge.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    aria-pressed={isSelected}
                    onClick={() => onFilterByTech(badge)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isSelected
                        ? 'border-cyan-400/50 bg-sky-500 text-slate-950 font-semibold shadow-[0_0_14px_-4px_rgba(34,211,238,0.5)]'
                        : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-cyan-400/40 hover:bg-cyan-500/10 hover:text-white'
                    }`}
                  >
                    <span>{badge}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? 'text-slate-900/80' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeTechFilter && (
              <div className="flex items-center gap-2">
                <span className="hidden font-mono text-[11px] text-cyan-300 sm:inline">
                  {activeMatchRepos.length} synced repos
                </span>
                <button
                  type="button"
                  onClick={onClearTechFilter}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-500/20 cursor-pointer shrink-0"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset ({activeTechFilter})</span>
                </button>
              </div>
            )}
          </SpotlightCard>
        )}
      </div>
    </section>
  );
}
