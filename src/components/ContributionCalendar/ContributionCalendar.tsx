import { useEffect, useState } from 'react';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

interface ContributionCalendarProps {
  username: string;
}

const YEARS = [2026, 2025, 2024];

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-[var(--bg-secondary)] border border-[var(--grid-border)]',
  1: 'bg-[#bbf7d0] dark:bg-[#14532d]',
  2: 'bg-[#86efac] dark:bg-[#166534]',
  3: 'bg-[#22c55e] dark:bg-[#15803d]',
  4: 'bg-[#15803d] dark:bg-[#22c55e]',
};

export function ContributionCalendar({ username }: ContributionCalendarProps) {
  const [year, setYear] = useState<number>(YEARS[0]);
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveDay(null);

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<ApiResponse>;
      })
      .then((data) => {
        if (cancelled) return;
        const list = Array.isArray(data.contributions) ? data.contributions : [];
        const yearTotal = data.total?.[String(year)] ?? list.reduce((sum, d) => sum + d.count, 0);
        setDays(list);
        setTotal(yearTotal);
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError('Unable to load live GitHub contributions right now.');
        setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [username, year]);

  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-2">
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {loading
              ? 'Loading contributions...'
              : error
                ? 'Contribution data unavailable'
                : `${(total ?? 0).toLocaleString()} contributions`}
          </p>
          {!loading && !error && (
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              in {year}
            </span>
          )}
        </div>

        <div
          className="flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] p-0.5"
          role="group"
          aria-label="Select contribution year"
        >
          {YEARS.map((y) => {
            const isActive = year === y;
            return (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                aria-pressed={isActive}
                className={`rounded-[3px] px-2.5 py-1 font-mono text-[11px] font-medium transition-all ${
                  isActive
                    ? 'bg-[var(--accent-green)] text-white shadow-[var(--shadow-subtle)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {y}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 overflow-x-auto pb-1.5">
        {loading ? (
          <div className="h-[96px] w-full animate-pulse rounded-[var(--radius-sm)] bg-[var(--bg-secondary)]" />
        ) : error ? (
          <div className="flex h-[96px] items-center justify-center rounded-[var(--radius-sm)] border border-dashed border-[var(--grid-border)] px-4 text-center font-mono text-xs text-[var(--text-secondary)]">
            {error}
          </div>
        ) : (
          <div
            className="inline-flex gap-[3.5px]"
            role="grid"
            aria-label={`GitHub contributions for ${year}`}
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3.5px]">
                {week.map((day) => {
                  const isFocused = activeDay?.date === day.date;
                  return (
                    <button
                      key={day.date}
                      type="button"
                      onMouseEnter={() => setActiveDay(day)}
                      onMouseLeave={() => setActiveDay(null)}
                      onFocus={() => setActiveDay(day)}
                      onBlur={() => setActiveDay(null)}
                      onClick={() => setActiveDay(day)}
                      aria-label={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                      className={`h-[11px] w-[11px] rounded-[2.5px] transition-transform duration-150 focus:outline-none ${LEVEL_CLASSES[day.level]} ${
                        isFocused
                          ? 'scale-125 ring-2 ring-[var(--accent-green)] ring-offset-1 ring-offset-[var(--bg-surface)]'
                          : 'hover:scale-125'
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--grid-border)] pt-2.5">
        <p className="min-h-[1rem] font-mono text-[11px] text-[var(--text-secondary)]" aria-live="polite">
          {activeDay ? (
            <>
              <span className="font-medium text-[var(--text-primary)]">
                {activeDay.count} contribution{activeDay.count === 1 ? '' : 's'}
              </span>{' '}
              on {activeDay.date}
            </>
          ) : (
            <span>Hover or focus any square to inspect date &amp; count</span>
          )}
        </p>

        <div className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-secondary)]">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span key={lvl} className={`h-[10px] w-[10px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
