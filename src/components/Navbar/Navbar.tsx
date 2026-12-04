import { Info, Menu, X } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { useState } from 'react';
import { personalInfo } from '../../data/personalInfo';
import { useActiveSection } from '../../hooks/useActiveSection';
import type { Theme } from '../../hooks/useTheme';
import { DigitalClock } from '../DigitalClock/DigitalClock';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'playground', label: 'Playground' },
  { id: 'resources', label: 'Resources' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [infoOpen, setInfoOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  const hasEmail = !personalInfo.email.startsWith('[ADD');

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--grid-border)] bg-[var(--bg-main)]/90 backdrop-blur-sm">
      <div className="flex h-14 items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <a
            href="#portfolio"
            className="font-mono text-xs font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent-green)]"
          >
            Portfolio
          </a>
          <span className="hidden h-3.5 w-px bg-[var(--grid-border)] sm:inline-block" />
          <DigitalClock />
        </div>

        <nav className="hidden items-center gap-3 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`font-mono text-[11px] transition-colors ${
                  isActive
                    ? 'font-medium text-[var(--accent-green)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setInfoOpen((prev) => !prev)}
              aria-expanded={infoOpen}
              aria-label="Toggle quick profile information"
              title="Quick profile information"
              className={`flex h-7 w-7 items-center justify-center rounded border bg-[var(--bg-surface)] transition-colors ${
                infoOpen
                  ? 'border-[var(--accent-green)] text-[var(--accent-green)]'
                  : 'border-[var(--grid-border)] text-[var(--text-primary)] hover:border-[var(--accent-green)]'
              }`}
            >
              <Info className="h-3.5 w-3.5" />
            </button>

            {infoOpen && (
              <div
                role="dialog"
                aria-label="Quick profile information"
                className="absolute right-0 mt-2 w-64 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] p-3 shadow-sm"
              >
                <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                  {personalInfo.name}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">{personalInfo.title}</p>
                <p className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {personalInfo.location}
                </p>
                <div className="mt-2.5 flex flex-col gap-1 border-t border-[var(--grid-border)] pt-2 font-mono text-[11px]">
                  <span className="text-[var(--text-secondary)]">
                    Email:{' '}
                    {hasEmail ? (
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-[var(--text-primary)] underline decoration-[var(--grid-border)] hover:text-[var(--accent-green)]"
                      >
                        {personalInfo.email}
                      </a>
                    ) : (
                      <span>{personalInfo.email}</span>
                    )}
                  </span>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--text-primary)] hover:text-[var(--accent-green)]"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--text-primary)] hover:text-[var(--accent-green)]"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub profile"
            className="flex h-7 w-7 items-center justify-center rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-current"
              aria-hidden="true"
            >
              <path d={siGithub.path} />
            </svg>
          </a>

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="flex h-7 w-7 items-center justify-center rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="flex flex-col border-t border-[var(--grid-border)] bg-[var(--bg-surface)] px-4 py-2 md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`py-1.5 font-mono text-xs ${
                  isActive
                    ? 'font-medium text-[var(--accent-green)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
