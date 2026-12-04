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

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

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

  // Group flat day list into 7-day columns (weeks)
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs text-[var(--text-primary)]">
          {loading
            ? 'Loading contributions...'
            : error
              ? 'Contribution data unavailable'
              : `${total ?? 0} contributions in ${year}`}
        </p>

        <div className="flex items-center gap-1" role="group" aria-label="Select contribution year">
          {YEARS.map((y) => (
            <button
              key={y}
              type="button"
              onClick={() => setYear(y)}
              className={`rounded border px-2 py-0.5 font-mono text-[11px] transition-colors ${
                year === y
                  ? 'border-[var(--accent-green)] bg-[var(--accent-green-soft)] text-[var(--accent-green)]'
                  : 'border-[var(--grid-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 overflow-x-auto pb-1">
        {loading ? (
          <div className="h-[88px] w-full animate-pulse rounded bg-[var(--bg-secondary)]" />
        ) : error ? (
          <div className="flex h-[88px] items-center justify-center rounded border border-dashed border-[var(--grid-border)] px-4 text-center font-mono text-xs text-[var(--text-secondary)]">
            {error}
          </div>
        ) : (
          <div className="inline-flex gap-[3px]" role="grid" aria-label={`GitHub contributions for ${year}`}>
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-[3px]">
                {week.map((day) => (
                  <span
                    key={day.date}
                    title={`${day.count} contribution${day.count === 1 ? '' : 's'} on ${day.date}`}
                    className={`h-[10px] w-[10px] rounded-[2px] ${LEVEL_CLASSES[day.level]}`}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2.5 flex items-center justify-end gap-1.5 font-mono text-[10px] text-[var(--text-secondary)]">
        <span>Less</span>
        {([0, 1, 2, 3, 4] as const).map((lvl) => (
          <span key={lvl} className={`h-[10px] w-[10px] rounded-[2px] ${LEVEL_CLASSES[lvl]}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

