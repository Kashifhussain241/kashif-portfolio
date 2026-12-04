import { ExternalLink, FileText, Mail, MessageSquare } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

export function ContactLinks() {
  const hasEmail = !personalInfo.email.startsWith('[ADD');
  const hasWhatsApp = !personalInfo.whatsapp.startsWith('[ADD');
  const hasResume = !personalInfo.resumeUrl.startsWith('[ADD');

  return (
    <div className="flex flex-wrap gap-2 font-mono text-xs">
      {hasEmail ? (
        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>{personalInfo.email}</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-secondary)]">
          <Mail className="h-3.5 w-3.5" />
          <span>Email: {personalInfo.email}</span>
        </span>
      )}

      {hasWhatsApp ? (
        <a
          href={personalInfo.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-secondary)]">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>WhatsApp: {personalInfo.whatsapp}</span>
        </span>
      )}

      <a
        href={personalInfo.linkedin}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
      >
        <span>LinkedIn</span>
        <ExternalLink className="h-3 w-3" />
      </a>

      <a
        href={personalInfo.github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
      >
        <span>GitHub</span>
        <ExternalLink className="h-3 w-3" />
      </a>

      {hasResume ? (
        <a
          href={personalInfo.resumeUrl}
          download
          className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Resume</span>
        </a>
      ) : (
        <span className="inline-flex items-center gap-1.5 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[var(--text-secondary)]">
          <FileText className="h-3.5 w-3.5" />
          <span>Resume: {personalInfo.resumeUrl}</span>
        </span>
      )}
    </div>
  );
}

