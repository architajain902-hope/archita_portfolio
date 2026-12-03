import { CheckCircle2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LiveProgressTrackerSection } from './components/LiveProgressTrackerSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { TechStackSection } from './components/TechStackSection';
import { PROFILE } from './data/portfolioData';
import { useGitHubPortfolioSync } from './hooks/useGitHubPortfolioSync';

interface ToastNotification {
  testId: string;
  message: string;
  highlight?: string;
}

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedTechFilter, setSelectedTechFilter] = useState<string | null>(
    null
  );
  const [globalArchitectureMode, setGlobalArchitectureMode] = useState(false);
  const [globalArchitectureToggleSeq, setGlobalArchitectureToggleSeq] =
    useState(0);
  const [toast, setToast] = useState<ToastNotification | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const {
    projects,
    trackerNodes,
    syncing,
    lastSyncedAt,
    syncStatusLabel,
    syncLive,
  } = useGitHubPortfolioSync();

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((nextToast: ToastNotification) => {
    setToast(nextToast);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const triggerEmailCopyToast = useCallback(() => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    } else if (typeof document !== 'undefined') {
      const temp = document.createElement('textarea');
      temp.value = PROFILE.email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand('copy');
      } catch {
        // Ignore clipboard denial in restricted environments
      }
      document.body.removeChild(temp);
    }
    showToast({
      testId: 'copy-email-toast',
      message: 'Copied to clipboard!',
      highlight: PROFILE.email,
    });
  }, [showToast]);

  const handleFilterByTech = useCallback(
    (tech: string) => {
      setSelectedTechFilter(tech);
      scrollToSection('projects');
    },
    [scrollToSection]
  );

  const handleToggleArchitectureGlobal = useCallback(() => {
    setGlobalArchitectureMode((prev) => {
      const next = !prev;
      setGlobalArchitectureToggleSeq((seq) => seq + 1);
      showToast({
        testId: 'architecture-mode-toast',
        message: next
          ? 'Architecture diagrams enabled across projects'
          : 'Restored Live UI previews across projects',
      });
      return next;
    });
    scrollToSection('projects');
  }, [scrollToSection, showToast]);

  const handleSelectCommand = (commandId: string) => {
    switch (commandId) {
      case 'open-resume':
        setResumeOpen(true);
        break;
      case 'nav-about':
        scrollToSection('about');
        break;
      case 'nav-stack':
        scrollToSection('stack');
        break;
      case 'nav-projects':
        scrollToSection('projects');
        break;
      case 'nav-achievements':
        scrollToSection('achievements');
        break;
      case 'toggle-architecture':
        handleToggleArchitectureGlobal();
        break;
      case 'nav-tracker':
        scrollToSection('tracker');
        break;
      case 'nav-contact':
        scrollToSection('contact');
        break;
      case 'copy-email':
        triggerEmailCopyToast();
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f4f6fb]">
      <div
        aria-hidden="true"
        data-testid="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.65)] transition-transform duration-75"
      />

      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <main>
        <HeroSection
          projects={projects}
          lastSyncedAt={lastSyncedAt}
          syncing={syncing}
          onOpenResume={() => setResumeOpen(true)}
          onOpenCommandPalette={() => setCommandPaletteOpen(true)}
          onJumpToSection={scrollToSection}
        />
        <AboutSection />
        <TechStackSection
          projects={projects}
          activeTechFilter={selectedTechFilter}
          onFilterByTech={handleFilterByTech}
          onClearTechFilter={() => setSelectedTechFilter(null)}
        />
        <ProjectsSection
          projects={projects}
          activeTechFilter={selectedTechFilter}
          onSelectTechFilter={setSelectedTechFilter}
          globalArchitectureMode={globalArchitectureMode}
          globalArchitectureToggleSeq={globalArchitectureToggleSeq}
          syncing={syncing}
          lastSyncedAt={lastSyncedAt}
          syncStatusLabel={syncStatusLabel}
          onSyncLive={() => void syncLive()}
        />
        <AchievementsSection />
        <LiveProgressTrackerSection
          nodes={trackerNodes}
          syncing={syncing}
          lastSyncedAt={lastSyncedAt}
          syncStatusLabel={syncStatusLabel}
          onSyncLive={() => void syncLive()}
        />
        <ContactSection
          onCopyEmail={triggerEmailCopyToast}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <Footer />

      <CommandPaletteModal
        open={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectCommand={handleSelectCommand}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          data-testid={toast.testId}
          className="animate-panel-enter fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-cyan-400/40 bg-[#0b101b]/95 px-4 py-3 text-sm text-slate-100 shadow-[0_14px_40px_-10px_rgba(34,211,238,0.35)] backdrop-blur-md"
        >
          <CheckCircle2
            className="h-4 w-4 shrink-0 text-cyan-300"
            aria-hidden="true"
          />
          <span>
            {toast.message}
            {toast.highlight && (
              <>
                {' '}
                <span className="font-mono text-cyan-200">{toast.highlight}</span>
              </>
            )}
          </span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 rounded-md p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
