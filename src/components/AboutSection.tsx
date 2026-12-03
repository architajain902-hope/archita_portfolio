import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { COMMUNITY_HIGHLIGHTS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function AboutSection() {
  const [selectedId, setSelectedId] = useState(COMMUNITY_HIGHLIGHTS[0].id);

  const selectedMilestone =
    COMMUNITY_HIGHLIGHTS.find((item) => item.id === selectedId) ??
    COMMUNITY_HIGHLIGHTS[0];

  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-sky-300">
                About &amp; Community
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Rapid prototyping, AI-assisted builds &amp; campus tech leadership
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-slate-300">
                Pursuing B.Tech in Computer Science &amp; Engineering (IoT) at
                Samrat Ashok Technological Institute (SATI), Vidisha (Class of
                2030). I combine full-stack React &amp; Supabase development
                with AI/ML, Data Science, and rapid prototyping—while actively
                leading peer initiatives in Google Developer Groups (GDG) and the
                National Digital Library of India (NDLI) Club.
              </p>
            </div>

            {/* Interactive Milestone Spotlight Panel */}
            <SpotlightCard className="glass-surface glass-surface-hover mt-8 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.28)]">
              <div
                key={selectedMilestone.id}
                data-testid="about-spotlight-panel"
                className="animate-panel-enter"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="font-semibold text-sky-300">
                    {selectedMilestone.organization}
                  </span>
                  <span>{selectedMilestone.focusArea}</span>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-white">
                  {selectedMilestone.role}
                </h3>

                <div className="mt-4 border-t border-white/[0.08] pt-4">
                  <ul className="space-y-2.5 text-xs leading-relaxed text-slate-300">
                    {selectedMilestone.takeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <ArrowRight
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {COMMUNITY_HIGHLIGHTS.map((item, idx) => {
              const isSelected = item.id === selectedMilestone.id;
              return (
                <SpotlightCard key={item.id} className="h-full rounded-2xl">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className={`glass-surface glass-surface-hover flex h-full w-full flex-col justify-between rounded-2xl p-6 text-left cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? 'border-cyan-400/50 bg-sky-500/[0.08]'
                        : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="font-mono text-slate-500">
                            0{idx + 1}.
                          </span>
                          <span className="font-medium text-sky-300">
                            {item.organization}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {item.timeframe}
                          </span>
                        </div>

                        <ArrowUpRight
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isSelected ? 'text-sky-300' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-slate-100">
                        {item.role}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {item.summary}
                      </p>
                    </div>
                  </button>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
