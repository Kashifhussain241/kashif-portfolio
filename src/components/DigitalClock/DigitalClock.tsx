import { useEffect, useState } from 'react';

// Created once, reused on every tick (cheaper than building a formatter each second)
const timeFmt = new Intl.DateTimeFormat(undefined, {
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
const dateFmt = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});
const fullFmt = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'full',
  timeStyle: 'long',
});

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Ticks exactly on each new second and re-syncs when the tab becomes visible again
function useNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    let timer = 0;

    const tick = () => {
      setNow(new Date());
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5);
    };

    const onVisibility = () => {
      window.clearTimeout(timer);
      if (!document.hidden) tick();
    };

    tick();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return now;
}

export function DigitalClock() {
  const now = useNow();

  const parts = timeFmt.formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '';

  const hour = part('hour');
  const minute = part('minute');
  const second = part('second');
  const dayPeriod = part('dayPeriod'); // AM / PM (empty in 24-hour locales)

  // classic blinking colon: visible on even seconds (always visible if reduced motion)
  const colonVisible = prefersReducedMotion() || now.getSeconds() % 2 === 0;

  const full = fullFmt.format(now);

  return (
    <div
      className="flex select-none flex-col items-start leading-tight"
      role="timer"
      aria-label={`Current local time and date: ${full}`}
      title={full}
    >
      <time
        dateTime={now.toISOString()}
        className="flex items-baseline font-serif text-lg font-semibold tabular-nums tracking-wide text-[var(--text-primary)]"
      >
        <span>{hour}</span>
        <span
          aria-hidden="true"
          className={`mx-px transition-opacity duration-300 ${colonVisible ? 'opacity-100' : 'opacity-20'
            }`}
        >
          :
        </span>
        <span>{minute}</span>
        <span className="ml-0.5 font-mono text-[11px] font-normal text-[var(--text-secondary)]">
          :{second}
        </span>
        {dayPeriod && (
          <span className="ml-1 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
            {dayPeriod}
          </span>
        )}
      </time>

      <span className="mt-0.5 font-mono text-[11px] tracking-wide text-[var(--text-secondary)]">
        {dateFmt.format(now)}
      </span>
    </div>
  );
}