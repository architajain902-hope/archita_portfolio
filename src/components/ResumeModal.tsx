import {
  Award,
  BadgeCheck,
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Printer,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  CONCEPT_PROJECTS,
  LEADERSHIP_ROLES,
  PROFILE,
  SKILL_CLUSTERS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

const RESUME_PROJECTS = [
  {
    name: 'Study Tracker (study-track)',
    tag: '3rd Place Winner — Build With AI Workshop',
    stack: 'React · Vite · Supabase · Tailwind CSS',
    summary:
      'Built and pitched a difficulty-weighted academic planner and cognitive load tracker backed by Supabase PostgreSQL.',
  },
  {
    name: 'Earth Information Jukebox (Earth-Jukebox)',
    tag: '7th Place — NASA Space Apps Challenge (Bhopal Block)',
    stack: 'React · Vite · Data Visualization',
    summary:
      'Interactive Earth-observation soundscape & data explorer mapping regional streams to coordinates.',
  },
  {
    name: `${CONCEPT_PROJECTS[0].name} (Smart India Hackathon Concept)`,
    tag: 'Hackathon Concept',
    stack: 'Python · Folium · AI/ML · Geospatial · IoT',
    summary: CONCEPT_PROJECTS[0].description,
  },
  {
    name: 'Stale Detector (PurabTomar/stale-detector)',
    tag: 'Collaborative Project',
    stack: 'AI · Information Reliability · Web Audit',
    summary:
      'Collaborative AI-powered information reliability tool evaluating content freshness, inactive branches, and outdated technical answers.',
  },
];

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyResumeText = async () => {
    const plainText = [
      `${PROFILE.name} — ${PROFILE.degree}`,
      `${PROFILE.institution} | ${PROFILE.location}`,
      `Email: ${PROFILE.email} | Location: ${PROFILE.location}`,
      `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
      '',
      `SUMMARY: ${PROFILE.bioLead}`,
      '',
      'PROJECTS & CONCEPTS:',
      ...RESUME_PROJECTS.map((p) => `- ${p.name} [${p.tag}] (${p.stack}): ${p.summary}`),
      '',
      'SKILLS:',
      '- Web & Full-Stack: React, Vite, Supabase, Tailwind CSS',
      ...SKILL_CLUSTERS.map(
        (c) => `- ${c.title}: ${c.skills.map((s) => s.label).join(', ')}`
      ),
      '',
      'ACHIEVEMENTS:',
      ...ACHIEVEMENTS.map((a) => `- ${a.rankBadge} — ${a.title}: ${a.detail}`),
      '',
      'PARTICIPATION CERTIFICATES:',
      ...CERTIFICATES.map((c) => `- ${c.title} (${c.issuer})`),
      '',
      'LEADERSHIP & CAMPUS ROLES:',
      ...LEADERSHIP_ROLES.map(
        (r) => `- ${r.role} — ${r.organization}: ${r.summary}`
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-testid="full-resume-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="glass-surface relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-cyan-400/25 p-6 sm:p-8 print:max-h-none print:overflow-visible print:border-0 print:bg-white print:text-slate-900 print:shadow-none">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5 print:border-slate-300">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-cyan-300 print:text-sky-700">
              Curriculum Vitae · Combined Resume
            </p>
            <h2
              id="resume-modal-title"
              className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl print:text-slate-900"
            >
              {PROFILE.name}
            </h2>
            <p className="mt-1 text-xs font-medium text-sky-300 sm:text-sm print:text-slate-700">
              {PROFILE.degree} · {PROFILE.institution}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300 print:text-slate-700">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 print:text-slate-700"
              >
                <Mail className="h-3.5 w-3.5 text-cyan-300 print:text-sky-700" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-cyan-300 print:text-sky-700" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 print:text-slate-700"
              >
                <Linkedin className="h-3.5 w-3.5 text-cyan-300 print:text-sky-700" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-300 print:text-slate-700"
              >
                <Github className="h-3.5 w-3.5 text-cyan-300 print:text-sky-700" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume modal"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 cursor-pointer print:hidden"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-sm text-slate-300 print:text-slate-800">
          {/* Summary & Education */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <section className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:col-span-7 print:border-slate-300 print:bg-slate-50">
              <h3 className="font-display text-sm font-semibold text-white print:text-slate-900">
                Profile Summary
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                {PROFILE.bioLead}
              </p>
            </section>

            <section className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:col-span-5 print:border-slate-300 print:bg-slate-50">
              <h3 className="font-display text-sm font-semibold text-white print:text-slate-900">
                Education
              </h3>
              <p className="mt-2 text-xs font-semibold text-slate-100 print:text-slate-900">
                {PROFILE.institution}
              </p>
              <p className="mt-1 text-xs text-sky-300 print:text-sky-700">
                B.Tech in CSE (IoT) · Class of 2030
              </p>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-slate-400 print:text-slate-600">
                2026 — 2030 · {PROFILE.location}
              </p>
            </section>
          </div>

          {/* Projects & Hackathon Concepts */}
          <section>
            <h3 className="font-display text-sm font-semibold text-white print:text-slate-900">
              Featured Projects &amp; Hackathon Concepts
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {RESUME_PROJECTS.map((proj) => (
                <div
                  key={proj.name}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4 print:border-slate-300 print:bg-slate-50"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-xs font-semibold text-white print:text-slate-900">
                      {proj.name}
                    </p>
                    <span className="rounded border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-medium text-cyan-200 print:border-sky-300 print:bg-sky-50 print:text-sky-800">
                      {proj.tag}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-sky-300 print:text-sky-700">
                    {proj.stack}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Skills Matrix */}
          <section>
            <h3 className="font-display text-sm font-semibold text-white print:text-slate-900">
              Technical &amp; Leadership Skills
            </h3>
            <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 print:border-slate-300 print:bg-slate-50">
                <p className="text-xs font-semibold text-cyan-200 print:text-sky-800">
                  Full-Stack Web &amp; Core Systems
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                  React, Vite, Supabase, Tailwind CSS, Linux
                </p>
              </div>
              {SKILL_CLUSTERS.map((cluster) => (
                <div
                  key={cluster.id}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 print:border-slate-300 print:bg-slate-50"
                >
                  <p className="text-xs font-semibold text-cyan-200 print:text-sky-800">
                    {cluster.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300 print:text-slate-700">
                    {cluster.skills.map((s) => s.label).join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Achievements & Certificates + Leadership */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-xl border border-white/10 bg-white/[0.03] p-4 print:border-slate-300 print:bg-slate-50">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-semibold text-white print:text-slate-900">
                <Award className="h-4 w-4 text-cyan-300 print:text-sky-700" aria-hidden="true" />
                <span>Achievements &amp; Certificates</span>
              </h3>
              <ul className="mt-2.5 space-y-2 text-xs text-slate-300 print:text-slate-700">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a.id}>
                    <span className="font-semibold text-white print:text-slate-900">
                      {a.rankBadge} — {a.title}:
                    </span>{' '}
                    {a.detail}
                  </li>
                ))}
                <li className="border-t border-white/10 pt-2 text-[11px] text-sky-300 print:border-slate-300 print:text-sky-800">
                  <span className="inline-flex items-center gap-1 font-semibold">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Participation Certificates:
                  </span>{' '}
                  {CERTIFICATES.map((c) => c.title).join(' · ')}
                </li>
              </ul>
            </section>

            <section className="rounded-xl border border-white/10 bg-white/[0.03] p-4 print:border-slate-300 print:bg-slate-50">
              <h3 className="font-display text-sm font-semibold text-white print:text-slate-900">
                Leadership &amp; Campus Roles
              </h3>
              <ul className="mt-2.5 space-y-2.5 text-xs text-slate-300 print:text-slate-700">
                {LEADERSHIP_ROLES.map((role) => (
                  <li key={role.id}>
                    <p className="font-semibold text-white print:text-slate-900">
                      {role.role} — {role.organization}
                    </p>
                    <p className="mt-0.5 leading-relaxed">{role.summary}</p>
                    {role.highlights && (
                      <p className="mt-0.5 text-[11px] text-cyan-200 print:text-sky-800">
                        Events: {role.highlights.join(', ')}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 print:hidden">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400 cursor-pointer"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={handleCopyResumeText}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:bg-white/10 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>Full Summary Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Full Summary</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 hover:text-sky-200"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 hover:text-sky-200"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
