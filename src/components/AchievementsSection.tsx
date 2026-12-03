import { Award, BadgeCheck, BookOpen, CalendarCheck2, Trophy, Users } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  LEADERSHIP_ROLES,
} from '../data/portfolioData';
import type { AchievementItem } from '../utils/portfolioLogic';
import { SpotlightCard } from './SpotlightCard';

const ACCENT_CLASSES: Record<AchievementItem['accent'], string> = {
  cyan: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  sky: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
  amber: 'border-amber-400/35 bg-amber-400/15 text-amber-200',
  emerald: 'border-emerald-400/35 bg-emerald-400/15 text-emerald-200',
};

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      data-testid="achievements-section"
      className="scroll-mt-20 border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-sky-300">
            Recognition &amp; Campus Impact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Achievements, Certifications &amp; Campus Leadership
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Competitive sprint placements, college-level honors, participation
            certificates, and community leadership roles at SATI Vidisha.
          </p>
        </div>

        {/* 4-Card Achievements & Awards Bento Row */}
        <div
          data-testid="achievements-awards-grid"
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ACHIEVEMENTS.map((item, idx) => (
            <SpotlightCard
              key={item.id}
              staggerIndex={idx}
              data-testid={`achievement-card-${item.id}`}
              className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${ACCENT_CLASSES[item.accent]}`}
                  >
                    <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{item.rankBadge}</span>
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-slate-500">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-base font-semibold leading-snug tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-sky-300">
                  {item.event}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Bottom 12-Col Bento Split: Leadership & Campus Roles (8) + Participation Certificates (4) */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <SpotlightCard
            staggerIndex={2}
            data-testid="leadership-roles-card"
            className="glass-surface glass-surface-hover rounded-2xl p-6 lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                  Leadership &amp; Campus Roles
                </h3>
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                SATI Vidisha · Student Communities
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {LEADERSHIP_ROLES.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 transition-colors hover:border-cyan-400/30 ${
                    item.highlights ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-200">
                      {item.id === 'role-ndli' ? (
                        <BookOpen className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                      ) : item.id === 'role-events' ? (
                        <CalendarCheck2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                      )}
                      <span>{item.role}</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {item.organization}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.summary}
                  </p>

                  {item.highlights && item.highlights.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.highlights.map((ev) => (
                        <span
                          key={ev}
                          className="rounded-md border border-cyan-400/25 bg-cyan-500/[0.08] px-2.5 py-1 text-[11px] font-medium text-cyan-200"
                        >
                          {ev}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard
            staggerIndex={3}
            data-testid="participation-certificates-card"
            className="glass-surface glass-surface-hover flex flex-col justify-between rounded-2xl p-6 lg:col-span-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2">
                  <BadgeCheck
                    className="h-4 w-4 text-sky-300"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                    Participation Certificates
                  </h3>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {CERTIFICATES.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5 transition-colors hover:border-cyan-400/30"
                  >
                    <p className="font-display text-sm font-semibold leading-snug text-white">
                      {cert.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                    <p className="mt-2 inline-block rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                      {cert.category}
                    </p>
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
