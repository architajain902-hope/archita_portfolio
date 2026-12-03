import { Code, ExternalLink, Play, X } from 'lucide-react';
import { useEffect } from 'react';
import type { ProjectItem } from '../utils/portfolioLogic';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onLaunchDemo: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onLaunchDemo,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="glass-surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-medium text-sky-300">
              <span>{project.status}</span>
              <span className="mx-1.5" aria-hidden="true">
                ·
              </span>
              <span className="font-mono tabular-nums">{project.timeframe}</span>
            </p>
            <h2
              id="project-detail-title"
              className="mt-1 font-display text-2xl font-bold text-white"
            >
              {project.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-300">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} architecture modal`}
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm text-slate-300">
          <p className="leading-relaxed">{project.description}</p>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              System Architecture &amp; Engineering Notes
            </h3>
            <ul className="mt-2.5 space-y-2">
              {project.architectureNotes.map((note) => (
                <li
                  key={note}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-200"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-white">
              Key Deliverables
            </h3>
            <ul className="mt-2 space-y-1.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-sky-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveDemoAvailable && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLaunchDemo();
                }}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Live Demo</span>
              </button>
            )}

            {project.sourceCodeUrl && (
              <a
                href={project.sourceCodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-100 transition-colors hover:bg-white/10"
              >
                <Code className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source Code</span>
                <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
