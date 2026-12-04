import { ArrowDownRight, FileText, Mail, MapPin } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { personalInfo } from '../../data/personalInfo';
import { DottedMatrix } from '../DottedMatrix/DottedMatrix';

export function ProfileHero() {
  const hasEmail = !personalInfo.email.startsWith('[ADD');
  const hasResume = !personalInfo.resumeUrl.startsWith('[ADD');

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden px-5 py-10 sm:px-8 sm:py-12"
    >
      <DottedMatrix />

      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4 sm:items-center">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--grid-border)] bg-[var(--bg-surface)] font-mono text-lg font-semibold text-[var(--text-primary)] shadow-xs sm:h-20 sm:w-20"
            aria-label={`${personalInfo.name} profile avatar`}
          >
            KH
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {personalInfo.name}
              </h1>
              <span className="rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
                Updated {personalInfo.lastUpdated}
              </span>
            </div>

            <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
              {personalInfo.title}
            </p>

            <p className="mt-1 flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)]">
              <MapPin className="h-3 w-3 text-[var(--accent-green)]" />
              <span>{personalInfo.location}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2.5">
        {hasResume ? (
          <a
            href={personalInfo.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 rounded border border-[var(--text-primary)] bg-[var(--text-primary)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--bg-main)] transition-opacity hover:opacity-90"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        ) : (
          <span
            title="Resume PDF will be linked once supplied"
            className="inline-flex cursor-not-allowed items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-secondary)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume {personalInfo.resumeUrl}</span>
          </span>
        )}

        <a
          href="#projects"
          className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
        >
          <span>View Projects</span>
          <ArrowDownRight className="h-3.5 w-3.5" />
        </a>

        <div className="ml-auto flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
          {hasEmail ? (
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-1 hover:border-[var(--accent-green)] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-3 w-3" />
              <span>Email</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-1">
              <Mail className="h-3 w-3" />
              <span>{personalInfo.email}</span>
            </span>
          )}

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-1 hover:border-[var(--accent-green)] hover:text-[var(--text-primary)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3 fill-current"
              aria-hidden="true"
            >
              <path d={siGithub.path} />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2 py-1 hover:border-[var(--accent-green)] hover:text-[var(--text-primary)]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3 fill-current"
              aria-hidden="true"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
