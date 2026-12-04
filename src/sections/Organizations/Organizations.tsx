import { ExternalLink } from 'lucide-react';
import { experiences } from '../../data/experience';

export function Organizations() {
  return (
    <section id="organizations" className="px-5 py-8 sm:px-8" aria-labelledby="orgs-heading">
      <h2 id="orgs-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
        Organizations &amp; Projects
      </h2>

      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {experiences.map((org) => (
          <div
            key={org.id}
            className="flex flex-col justify-between rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] p-3"
          >
            <div>
              <p className="text-xs font-medium text-[var(--text-primary)]">
                {org.organization}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                {org.role}
              </p>
            </div>

            {org.website && (
              <a
                href={org.website}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] text-[var(--accent-green)] hover:underline"
              >
                <span>Visit</span>
                <ExternalLink className="h-2.5 w-2.5" />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

