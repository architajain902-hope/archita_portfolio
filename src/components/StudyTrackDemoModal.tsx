import { CheckSquare, Plus, RotateCcw, Square, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { INITIAL_STUDY_DEMO_TASKS } from '../data/portfolioData';
import {
  calculateCognitiveLoad,
  type StudySessionTask,
} from '../utils/portfolioLogic';

interface StudyTrackDemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function StudyTrackDemoModal({
  open,
  onClose,
}: StudyTrackDemoModalProps) {
  const [tasks, setTasks] = useState<StudySessionTask[]>(
    INITIAL_STUDY_DEMO_TASKS
  );
  const [newSubject, setNewSubject] = useState('AI-101');
  const [newTitle, setNewTitle] = useState('');
  const [newDuration, setNewDuration] = useState(45);
  const [newDifficulty, setNewDifficulty] = useState<1 | 2 | 3>(2);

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

  const summary = calculateCognitiveLoad(tasks);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    const added: StudySessionTask = {
      id: `task-${Date.now()}`,
      subject: newSubject.trim() || 'STUDY',
      title: trimmed,
      durationMinutes: Number(newDuration) || 30,
      difficulty: newDifficulty,
      completed: false,
    };

    setTasks((prev) => [added, ...prev]);
    setNewTitle('');
  };

  const bandTone =
    summary.loadBand === 'Intense'
      ? 'text-rose-300'
      : summary.loadBand === 'Balanced'
        ? 'text-sky-300'
        : 'text-emerald-300';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-demo-title"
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
              Interactive Preview · STUDY-TRACK
            </p>
            <h2
              id="study-demo-title"
              className="mt-1 font-display text-2xl font-bold text-white"
            >
              Cognitive Load &amp; Sprint Simulator
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close STUDY-TRACK demo"
            className="rounded-lg border border-white/15 bg-white/5 p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Live Load Metrics */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs text-slate-400">Cognitive Load</p>
            <div className="mt-1 flex items-baseline gap-2 whitespace-nowrap">
              <span
                data-testid="demo-load-score"
                className={`font-mono text-2xl font-semibold tabular-nums ${bandTone}`}
              >
                {summary.loadScore}%
              </span>
              <span className={`text-xs font-semibold ${bandTone}`}>
                {summary.loadBand}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
            >
              <div
                style={{ width: `${summary.loadScore}%` }}
                className={`h-full rounded-full transition-all duration-200 ${
                  summary.loadBand === 'Intense'
                    ? 'bg-rose-400'
                    : summary.loadBand === 'Balanced'
                      ? 'bg-sky-400'
                      : 'bg-emerald-400'
                }`}
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs text-slate-400">Remaining Study Time</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
              {summary.remainingMinutes} min
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs text-slate-400">Sessions Completed</p>
            <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-white">
              {summary.completedCount}/{summary.totalCount}
            </p>
          </div>
        </div>

        {/* Add Study Session Form */}
        <form
          onSubmit={handleAddTask}
          className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 sm:grid-cols-12"
        >
          <div className="sm:col-span-3">
            <label
              htmlFor="demo-subject"
              className="block text-xs text-slate-400"
            >
              Course
            </label>
            <input
              id="demo-subject"
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-5">
            <label htmlFor="demo-task" className="block text-xs text-slate-400">
              Study Session Title
            </label>
            <input
              id="demo-task"
              type="text"
              placeholder="e.g. Prompt Engineering Notes"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="demo-duration"
              className="block text-xs text-slate-400"
            >
              Minutes
            </label>
            <select
              id="demo-duration"
              value={newDuration}
              onChange={(e) => setNewDuration(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-white/15 bg-[#0e131e] px-2.5 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
            >
              <option value={25}>25m</option>
              <option value={45}>45m</option>
              <option value={60}>60m</option>
              <option value={90}>90m</option>
            </select>
          </div>

          <div className="sm:col-span-2 flex items-end">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>

          <div className="sm:col-span-12 flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-slate-400">Cognitive Difficulty:</span>
            {([1, 2, 3] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setNewDifficulty(level)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  newDifficulty === level
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/40'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/10'
                }`}
              >
                {level === 1 ? 'Light (1x)' : level === 2 ? 'Moderate (2x)' : 'Deep (3x)'}
              </button>
            ))}
          </div>
        </form>

        {/* Task Checklist */}
        <div className="mt-5 space-y-2.5">
          {tasks.map((task) => (
            <button
              key={task.id}
              type="button"
              onClick={() => toggleTask(task.id)}
              className="flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-sky-400/30 hover:bg-white/[0.05] cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                {task.completed ? (
                  <CheckSquare
                    className="h-4 w-4 shrink-0 text-sky-400"
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm font-medium ${
                      task.completed
                        ? 'line-through text-slate-500'
                        : 'text-slate-100'
                    }`}
                  >
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-400">
                    <span>{task.subject}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono tabular-nums">
                      {task.durationMinutes}m
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>
                      Difficulty{' '}
                      {task.difficulty === 1
                        ? 'Light'
                        : task.difficulty === 2
                          ? 'Moderate'
                          : 'Deep'}
                    </span>
                  </p>
                </div>
              </div>

              <span className="shrink-0 text-xs text-slate-400">
                {task.completed ? 'Done' : 'Active'}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => setTasks(INITIAL_STUDY_DEMO_TASKS)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Sample Day</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
