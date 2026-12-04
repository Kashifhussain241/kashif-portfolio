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
        className="group flex w-full items-center justify-between gap-3 py-4 text-left transition-colors"
      >
        <div className="flex min-w-0 items-baseline gap-3">
          <span className="font-mono text-[11px] font-medium text-[var(--accent-gold)]">
            {project.number}
          </span>
          <span className="truncate text-[17px] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-green)] sm:text-[20px]">
            {project.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="hidden rounded-[var(--radius-sm)] border border-[var(--accent-green)]/25 bg-[var(--accent-green-light)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-green-deep)] sm:inline-block">
            {project.status}
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200 group-hover:text-[var(--accent-green)] ${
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
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
              <div className="space-y-4 pb-5 pl-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                {project.image && (
                  <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-surface)]">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="block h-auto w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              <div className="space-y-2 max-w-[68ch]">
                <p className="text-[14px] font-normal leading-[1.65] text-[var(--text-primary)] sm:text-[15px]">
                  {project.overview}
                </p>
                <p className="text-[13px] leading-[1.6]">
                  <span className="font-mono text-[11px] font-medium text-[var(--accent-green-deep)]">
                    Objective:{' '}
                  </span>
                  {project.objective}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                  Key Features
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-green)]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-3.5 shadow-[var(--shadow-subtle)] sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-green-deep)]">
                    Personal Contribution
                  </p>
                  <p className="mt-1 text-[var(--text-primary)]">{project.personalContribution}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-green-deep)]">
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
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--accent-green)] transition-colors hover:border-[var(--accent-green)]"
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
                      className="inline-flex items-center gap-1 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1 text-[var(--accent-green)] transition-colors hover:border-[var(--accent-green)]"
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
