import { Moon, Sun } from 'lucide-react';
import type { Theme } from '../../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isLight = theme === 'light';
  const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';

  // Both icons stay mounted and cross-fade with a small turn, so the swap feels smooth.
  // motion-reduce removes the movement for people who prefer less motion.
  const iconBase =
    'absolute h-3.5 w-3.5 transition-all duration-300 ease-out motion-reduce:transition-none';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      title={label}
      className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] focus-visible:border-[var(--accent-green)] focus-visible:text-[var(--accent-green)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-green)] active:scale-95 motion-reduce:active:scale-100"
    >
      <Moon
        aria-hidden="true"
        className={`${iconBase} ${isLight ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
          }`}
      />
      <Sun
        aria-hidden="true"
        className={`${iconBase} ${isLight ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
          }`}
      />
    </button>
  );
}