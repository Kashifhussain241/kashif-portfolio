import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Mail, MapPin } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { personalInfo } from '../../data/personalInfo';
import { DottedMatrix } from '../DottedMatrix/DottedMatrix';
import { HeroIntroAnimation } from '../HeroIntroAnimation/HeroIntroAnimation';

export function ProfileHero() {
  const hasEmail = !personalInfo.email.startsWith('[ADD');
  const hasResume = !personalInfo.resumeUrl.startsWith('[ADD');

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden px-5 py-12 sm:px-8 sm:py-16"
    >
      <DottedMatrix />

      <div className="relative z-10">
        <HeroIntroAnimation />
      </div>

      <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04 }}
            className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent-green)]/30 bg-[var(--bg-surface)] p-1 shadow-[var(--shadow-card)] sm:h-24 sm:w-24"
            aria-label={`${personalInfo.name} profile avatar`}
          >
            <div className="flex h-full w-full items-center justify-center rounded-full border border-[var(--grid-border)] bg-[var(--bg-surface-tint)] font-mono text-xl font-semibold tracking-tight text-[var(--accent-green-deep)] sm:text-2xl">
              KH
            </div>
            <span
              className="absolute bottom-1 right-1 h-3 w-3 rounded-full border-2 border-[var(--bg-surface)] bg-[var(--accent-green)]"
              title="Available for opportunities"
              aria-hidden="true"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <h1
                className="font-bold tracking-[-0.04em] text-[var(--text-primary)]"
                style={{ fontSize: 'var(--text-hero)', lineHeight: 1.15 }}
              >
                {personalInfo.name}
              </h1>
              <span className="rounded-[var(--radius-sm)] border border-[var(--accent-gold)]/40 bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] font-normal tracking-wide text-[var(--text-secondary)] shadow-[var(--shadow-subtle)]">
                Updated {personalInfo.lastUpdated}
              </span>
            </div>

            <p className="mt-1.5 text-[15px] font-semibold leading-normal text-[var(--accent-green-deep)] sm:text-[17px]">
              {personalInfo.title}
            </p>

            <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-normal leading-normal text-[var(--text-secondary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-green)]" />
              <span>{personalInfo.location}</span>
            </p>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mt-8 flex flex-wrap items-center gap-3"
      >
        {hasResume ? (
          <a
            href={personalInfo.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-3.5 py-2 text-[13px] font-semibold text-[var(--text-primary)] shadow-[var(--shadow-subtle)] transition-all hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
        ) : (
          <span
            title="Resume PDF will be linked once supplied"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-secondary)] opacity-85"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume {personalInfo.resumeUrl}</span>
          </span>
        )}

        <a
          href="#projects"
          className="group inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--accent-green-deep)] bg-[var(--accent-green)] px-4 py-2 text-[13px] font-semibold text-white shadow-[var(--shadow-subtle)] transition-all hover:bg-[var(--accent-green-deep)]"
        >
          <span>View Projects</span>
          <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </a>

        <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[var(--text-secondary)] sm:ml-auto">
          {hasEmail ? (
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-medium">
              <Mail className="h-3.5 w-3.5" />
              <span>{personalInfo.email}</span>
            </span>
          )}

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d={siGithub.path} />
            </svg>
            <span>GitHub</span>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            <span>LinkedIn</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
