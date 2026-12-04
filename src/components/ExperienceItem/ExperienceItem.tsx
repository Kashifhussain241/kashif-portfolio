import { ChevronDown, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import type { ExperienceEntry } from '../../data/experience';

interface ExperienceItemProps {
  item: ExperienceEntry;
  defaultOpen?: boolean;
}

export function ExperienceItem({ item, defaultOpen = false }: ExperienceItemProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[var(--grid-border)] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors hover:text-[var(--accent-green)]"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-[var(--text-primary)]">
              {item.organization}
            </span>
            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
              · {item.role}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
            {item.duration}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 ${
              open ? 'rotate-180 text-[var(--accent-green)]' : ''
            }`}
          />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pb-4 pl-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              <p className="text-[var(--text-primary)]">{item.description}</p>

              {item.responsibilities.length > 0 && (
                <ul className="space-y-1">
                  {item.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-green)]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                {item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {item.website && (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent-green)] hover:underline"
                  >
                    <span>Website</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

