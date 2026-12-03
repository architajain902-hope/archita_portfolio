import {
  Activity,
  ArrowRight,
  Code2,
  Command,
  Cpu,
  ExternalLink,
  FileText,
  GitCommitHorizontal,
  Github,
  Linkedin,
  Rocket,
  Trophy,
  Users,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { useCountUp } from '../hooks/useCountUp';
import {
  computeHeroTelemetry,
  type DynamicProjectCardData,
} from '../utils/githubTracker';
import { SpotlightCard } from './SpotlightCard';

interface HeroSectionProps {
  projects: DynamicProjectCardData[];
  lastSyncedAt: number | null;
  syncing: boolean;
  onOpenResume: () => void;
  onOpenCommandPalette: () => void;
  onJumpToSection: (sectionId: string) => void;
}

const FOCUS_SPOTLIGHT_ITEMS = [
  {
    id: 'hackathons',
    kicker: 'Hackathons',
    title: '7th NASA Space Apps & 3rd Build With AI',
    detail: 'Bhopal Block finalist, Study Tracker pitch award & LandSafe NER (SIH)',
    icon: 'trophy' as const,
  },
  {
    id: 'gdgoc',
    kicker: 'Leadership',
    title: 'GDG Core Member & NDLI Club',
    detail: 'Organizing Build With AI, Build Your Fest & campus literacy drives',
    icon: 'users' as const,
  },
  {
    id: 'craft',
    kicker: 'Focus Area',
    title: 'Full-Stack Web, AI/ML, Data Science & IoT',
    detail: 'Rapid prototyping & AI-assisted apps with React, Supabase & Python',
    icon: 'cpu' as const,
  },
];

export function HeroSection({
  projects,
  lastSyncedAt,
  syncing,
  onOpenResume,
  onOpenCommandPalette,
  onJumpToSection,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const telemetry = useMemo(
    () => computeHeroTelemetry(projects, lastSyncedAt),
    [projects, lastSyncedAt]
  );

  const animatedRepoCount = useCountUp(telemetry.totalRepos);
  const animatedShippedCount = useCountUp(telemetry.shippedCount);
  const animatedLanguageCount = useCountUp(telemetry.languageCount);
  const animatedCommitsCount = useCountUp(telemetry.totalCommitsCounted);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] ambient-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1200px] px-6 pb-14 pt-10 lg:pb-20 lg:pt-14">
        <div
          data-testid="hero-bento-grid"
          className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Main Hero Bento Card */}
          <SpotlightCard
            staggerIndex={0}
            data-testid="hero-bento-main"
            className="glass-surface glass-surface-hover relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-7 lg:row-span-2"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-14 h-72 w-[440px] rounded-full bg-cyan-400/[0.11] blur-[105px]"
            />

            <div className="relative">
              <p className="text-xs font-medium tracking-wide text-sky-300 sm:text-sm">
                {PROFILE.roleLine}
              </p>

              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.75rem] lg:leading-[1.03]">
                {PROFILE.name}
              </h1>

              <p className="mt-4 max-w-2xl font-display text-xl font-medium tracking-tight text-slate-100 sm:text-2xl">
                {PROFILE.tagline}
              </p>

              <p className="mt-3.5 max-w-xl text-[15px] leading-[1.7] text-slate-300">
                {PROFILE.bioLead}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-6">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090e] cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Resume</span>
                </button>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>GitHub</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-slate-400"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/40 hover:bg-white/[0.09] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-slate-400"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  data-testid="hero-quick-jump-button"
                  onClick={onOpenCommandPalette}
                  aria-label="Open Quick Jump command palette"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-500/[0.08] px-4 py-2 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-cyan-400/55 hover:bg-cyan-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer"
                >
                  <Command className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span>Quick Jump</span>
                  <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                    ⌘K
                  </kbd>
                </button>
              </div>
            </div>

            {/* Grounded Workspace Banner Strip inside Hero Card */}
            <div className="relative mt-7 overflow-hidden rounded-xl border border-white/[0.09] bg-[#060911]">
              <div className="relative h-40 w-full overflow-hidden sm:h-44">
                {!imageFailed ? (
                  <img
                    src={PROFILE.heroImage}
                    alt="Minimalist dark developer workspace with laptop, mechanical keyboard, and cool cyan rim lighting"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="h-full w-full object-cover object-center opacity-85 transition-transform duration-500 hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-900 via-[#0d1422] to-slate-950">
                    <Code2 className="h-9 w-9 text-cyan-400" aria-hidden="true" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/35 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-slate-300">
                    B.Tech CSE (IoT) · SATI Vidisha · {PROFILE.location}
                  </span>
                  <button
                    type="button"
                    onClick={() => onJumpToSection('projects')}
                    className="inline-flex items-center gap-1 font-medium text-cyan-300 transition-colors hover:text-cyan-200 cursor-pointer"
                  >
                    <span>Explore live builds</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Live Developer Metrics Card (GitHub API Cache Telemetry) */}
          <SpotlightCard
            staggerIndex={1}
            data-testid="hero-telemetry-card"
            className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Activity
                    className="h-4 w-4 text-cyan-300"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-base font-semibold tracking-tight text-white">
                    Live Developer Metrics
                  </h2>
                </div>

                <span
                  data-testid="telemetry-system-status"
                  className="inline-flex items-center gap-2 rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  <span>{syncing ? 'Syncing Telemetry' : 'System Online'}</span>
                </span>
              </div>

              {/* Animated Telemetry Counters */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                  <p className="text-[11px] text-slate-400">Public Repos</p>
                  <p
                    data-testid="metric-total-repos"
                    className="mt-1 font-display text-2xl font-bold tabular-nums text-white"
                  >
                    {animatedRepoCount}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    Tracked live
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                  <p className="text-[11px] text-slate-400">Live Deploys</p>
                  <p
                    data-testid="metric-shipped-repos"
                    className="mt-1 font-display text-2xl font-bold tabular-nums text-cyan-300"
                  >
                    {animatedShippedCount}
                  </p>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    With live UI
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3">
                  <p className="text-[11px] text-slate-400">Languages</p>
                  <p
                    data-testid="metric-language-count"
                    className="mt-1 font-display text-2xl font-bold tabular-nums text-white"
                  >
                    {animatedLanguageCount}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tabular-nums text-slate-400">
                    {animatedCommitsCount > 0
                      ? `${animatedCommitsCount} commits`
                      : 'GitHub API'}
                  </p>
                </div>
              </div>

              {/* Active Languages Breakdown Bar */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-300">
                    Active Languages
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {telemetry.isLiveSynced
                      ? 'Live GitHub cache'
                      : 'Cached baseline'}
                  </span>
                </div>

                <div
                  data-testid="language-breakdown-bar"
                  className="mt-2 flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-white/[0.06]"
                >
                  {telemetry.languages.map((lang) => (
                    <div
                      key={lang.name}
                      style={{ width: `${Math.max(lang.percentage, 6)}%` }}
                      title={`${lang.name}: ${lang.percentage}%`}
                      className={`${lang.barColorClass} h-full transition-all duration-500`}
                    />
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]">
                  {telemetry.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-1.5 text-slate-300"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 w-2 rounded-full ${lang.dotColorClass}`}
                      />
                      <span>{lang.name}</span>
                      <span className="font-mono tabular-nums text-slate-400">
                        {lang.percentage}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Latest Commit Timestamp Footer */}
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-400">
                <GitCommitHorizontal
                  className="h-3.5 w-3.5 text-cyan-300"
                  aria-hidden="true"
                />
                <span>Latest Commit Activity</span>
              </span>
              <span
                data-testid="metric-latest-commit-time"
                className="font-mono tabular-nums text-cyan-200"
              >
                {telemetry.latestPushFormatted}
              </span>
            </div>
          </SpotlightCard>

          {/* Focus & Community Spotlight Card */}
          <SpotlightCard
            staggerIndex={2}
            data-testid="hero-spotlight-card"
            className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Rocket
                    className="h-4 w-4 text-sky-300"
                    aria-hidden="true"
                  />
                  <h2 className="font-display text-base font-semibold tracking-tight text-white">
                    Focus &amp; Community Spotlight
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onJumpToSection('about')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-sky-300 transition-colors hover:text-cyan-200 cursor-pointer"
                >
                  <span>About</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 space-y-2.5">
                {FOCUS_SPOTLIGHT_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 transition-colors hover:border-cyan-400/30"
                  >
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                      {item.icon === 'trophy' ? (
                        <Trophy
                          className="h-3.5 w-3.5 text-cyan-300"
                          aria-hidden="true"
                        />
                      ) : item.icon === 'users' ? (
                        <Users
                          className="h-3.5 w-3.5 text-sky-300"
                          aria-hidden="true"
                        />
                      ) : (
                        <Cpu
                          className="h-3.5 w-3.5 text-emerald-300"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                          {item.kicker}
                        </span>
                        <span className="text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <p className="font-display text-xs font-semibold text-white">
                          {item.title}
                        </p>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
