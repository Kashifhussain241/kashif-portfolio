import { ChevronDown, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import type { ProjectEntry } from '../../data/projects';

interface ProjectAccordionProps {
  project: ProjectEntry;
  defaultOpen?: boolean;
}

export function ProjectAccordion({ project, defaultOpen = false }: ProjectAccordionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-[var(--grid-border)] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 py-3.5 text-left transition-colors hover:text-[var(--accent-green)]"
      >
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
            {project.number}
          </span>
          <span className="truncate text-sm font-medium text-[var(--text-primary)]">
            {project.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="hidden rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)] sm:inline-block">
            {project.status}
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
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="space-y-4 pb-5 pl-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="space-y-2">
                <p className="text-[var(--text-primary)]">{project.overview}</p>
                <p>
                  <span className="font-mono text-[11px] text-[var(--text-primary)]">
                    Objective:{' '}
                  </span>
                  {project.objective}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Key Features
                </p>
                <ul className="mt-1.5 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-green)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] p-3 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Personal Contribution
                  </p>
                  <p className="mt-1 text-[var(--text-primary)]">{project.personalContribution}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Architecture
                  </p>
                  <p className="mt-1 text-[var(--text-primary)]">{project.architecture}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Challenge
                  </p>
                  <p className="mt-1">{project.challenge}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                    Solution
                  </p>
                  <p className="mt-1">{project.solution}</p>
                </div>
              </div>

              {(project.repoUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-3 pt-1 font-mono text-[11px]">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent-green)] hover:underline"
                    >
                      <span>Repository</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent-green)] hover:underline"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

