import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05070b] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-slate-100">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            B.Tech CSE (IoT) · SATI Vidisha · GDG &amp; NDLI Club · Built with React &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
          <a href="#about" className="hover:text-slate-200">
            About
          </a>
          <a href="#stack" className="hover:text-slate-200">
            Stack
          </a>
          <a href="#projects" className="hover:text-slate-200">
            Projects
          </a>
          <a href="#achievements" className="hover:text-slate-200">
            Achievements
          </a>
          <a href="#tracker" className="hover:text-slate-200">
            Tracker
          </a>
          <a href="#contact" className="hover:text-slate-200">
            Contact
          </a>
          <span className="text-slate-500">© 2026</span>
        </div>
      </div>
    </footer>
  );
}
