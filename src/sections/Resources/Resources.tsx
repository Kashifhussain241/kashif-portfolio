import { ExternalLink, FileText } from 'lucide-react';
import { resources } from '../../data/resources';

export function Resources() {
  return (
    <section id="resources" className="px-5 py-8 sm:px-8" aria-labelledby="resources-heading">
      <h2 id="resources-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
        Resources
      </h2>

      <div className="mt-4 divide-y divide-[var(--grid-border)] border-y border-[var(--grid-border)]">
        {resources.map((item) => (
          <div key={item.label} className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)]">{item.label}</p>
              <p className="text-xs text-[var(--text-secondary)]">{item.description}</p>
            </div>

            {item.isPlaceholder ? (
              <span className="inline-flex shrink-0 items-center gap-1 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                <FileText className="h-3 w-3" />
                <span>{item.url}</span>
              </span>
            ) : (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
              >
                <span>Open</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

