import {
  ArrowRight,
  Command,
  Compass,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Network,
  Search,
  X,
} from 'lucide-react';
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from 'react';
import { COMMAND_PALETTE_ITEMS } from '../data/portfolioData';
import { filterCommands, type CommandActionItem } from '../utils/portfolioLogic';

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onSelectCommand: (commandId: string) => void;
}

function getCommandIcon(id: string, isSelected: boolean): ReactNode {
  const colorClass = isSelected ? 'text-cyan-300' : 'text-slate-400';
  switch (id) {
    case 'toggle-architecture':
      return <Network className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'open-resume':
      return <FileText className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'visit-github':
      return <Github className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'visit-linkedin':
      return <Linkedin className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    case 'copy-email':
      return <Copy className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
    default:
      return <Compass className={`h-4 w-4 shrink-0 ${colorClass}`} aria-hidden="true" />;
  }
}

export function CommandPaletteModal({
  open,
  onClose,
  onSelectCommand,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const anchorRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const filtered = filterCommands(COMMAND_PALETTE_ITEMS, query);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [open, onClose]);

  if (!open) return null;

  const activateCommand = (item: CommandActionItem) => {
    if (item.href) {
      anchorRefs.current[item.id]?.click();
      onClose();
      return;
    }
    onSelectCommand(item.id);
    onClose();
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev + 1) % filtered.length : 0
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0
          ? (prev - 1 + filtered.length) % filtered.length
          : 0
      );
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      activateCommand(filtered[activeIndex]);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="command-palette-title"
      data-testid="command-palette-dialog"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="glass-surface w-full max-w-xl overflow-hidden rounded-2xl border border-cyan-400/25 shadow-[0_24px_70px_-12px_rgba(6,182,212,0.22)]">
        <div className="flex items-center gap-3 border-b border-white/10 bg-[#0b101b]/90 px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search sections, resume, GitHub, LinkedIn, or actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to Projects, Resume, GitHub, LinkedIn, Copy Email..."
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump palette"
            className="rounded-lg border border-white/15 bg-white/5 p-1.5 text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <h2 id="command-palette-title" className="sr-only">
          Portfolio Quick Jump Palette
        </h2>

        <div className="max-h-[380px] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-400">
              No matching commands for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <div role="list" aria-label="Quick navigation commands" className="space-y-1">
              {filtered.map((item, idx) => {
                const isSelected = idx === activeIndex;
                const rowClassName = `flex w-full items-center justify-between gap-4 rounded-xl px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border border-cyan-400/35 bg-cyan-500/12 text-white shadow-[0_0_16px_-6px_rgba(34,211,238,0.35)]'
                    : 'border border-transparent text-slate-300 hover:bg-white/5'
                }`;

                const innerContent = (
                  <>
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                          isSelected
                            ? 'border-cyan-400/35 bg-cyan-400/10'
                            : 'border-white/10 bg-white/[0.03]'
                        }`}
                      >
                        {getCommandIcon(item.id, isSelected)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-100">
                          {item.title}
                        </p>
                        <p className="truncate text-xs text-slate-400">
                          {item.group}
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {item.shortcut && (
                        <kbd className="hidden rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
                          {item.shortcut}
                        </kbd>
                      )}
                      {item.href ? (
                        <ExternalLink
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected ? 'text-cyan-300' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                      ) : (
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 ${
                            isSelected ? 'text-cyan-300' : 'text-slate-500'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </>
                );

                return (
                  <div key={item.id} role="listitem">
                    {item.href ? (
                      <a
                        ref={(el) => {
                          anchorRefs.current[item.id] = el;
                        }}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => onClose()}
                        className={rowClassName}
                      >
                        {innerContent}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => {
                          onSelectCommand(item.id);
                          onClose();
                        }}
                        className={rowClassName}
                      >
                        {innerContent}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2.5 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Command className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
            <span>↑ ↓ to navigate · Enter to run</span>
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
