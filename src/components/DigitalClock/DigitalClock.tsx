import { useClock } from '../../hooks/useClock';

export function DigitalClock() {
  const { time, date } = useClock();

  return (
    <div
      className="flex flex-col leading-tight"
      aria-label="Current local time and date"
    >
      <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--text-primary)]">
        {time}
      </span>
      <span className="font-mono text-[10px] text-[var(--text-secondary)]">
        {date}
      </span>
    </div>
  );
}
