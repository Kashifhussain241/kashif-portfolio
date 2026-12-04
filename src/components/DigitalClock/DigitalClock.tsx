import { useClock } from '../../hooks/useClock';

export function DigitalClock() {
  const { time, date } = useClock();

  return (
    <div
      className="flex items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]"
      aria-label="Current local time and date"
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
      <span className="tabular-nums text-[var(--text-primary)]">{time}</span>
      <span className="hidden sm:inline">·</span>
      <span className="hidden sm:inline">{date}</span>
    </div>
  );
}

