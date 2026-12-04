import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="px-5 py-6 sm:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[var(--text-primary)]">{personalInfo.name}</p>
          <p className="font-mono text-[11px] text-[var(--text-secondary)]">
            {personalInfo.title} · © {year} 
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-secondary)]">
          <a href="#skills" className="hover:text-[var(--accent-green)]">
            Skills
          </a>
          <a href="#projects" className="hover:text-[var(--accent-green)]">
            Projects
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--accent-green)]"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--accent-green)]"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-1 text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
          <span>Top ↑</span>
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}

