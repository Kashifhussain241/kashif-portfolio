import { ExternalLink, FileText, Mail, MessageSquare } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';

// Values that still contain an "[ADD ...]" placeholder are treated as missing
const isMissing = (value?: string) => !value || value.trim().startsWith('[ADD');

// Accept either a full wa.me link or just a phone number
const toWhatsAppHref = (value: string) =>
  /^https?:\/\//i.test(value) ? value : `https://wa.me/${value.replace(/\D/g, '')}`;

const chipBase =
  'inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 transition-colors duration-150';

const linkStyles =
  'border-[var(--grid-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] ' +
  'hover:border-[var(--accent-green)] hover:text-[var(--accent-green)] ' +
  'focus-visible:border-[var(--accent-green)] focus-visible:text-[var(--accent-green)] ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ' +
  'focus-visible:outline-[var(--accent-green)]';

const placeholderStyles =
  'border-dashed border-[var(--grid-border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]';

export function ContactLinks() {
  // Built inside the component so it always reads the current personalInfo values
  const items = [
    {
      key: 'email',
      name: 'Email',
      label: personalInfo.email,
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <Mail className="h-3.5 w-3.5" aria-hidden="true" />,
      external: false,
      download: false,
    },
    {
      key: 'whatsapp',
      name: 'WhatsApp',
      label: 'WhatsApp',
      value: personalInfo.whatsapp,
      href: toWhatsAppHref(personalInfo.whatsapp ?? ''),
      icon: <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />,
      external: true,
      download: false,
    },
    {
      key: 'linkedin',
      name: 'LinkedIn',
      label: 'LinkedIn',
      value: personalInfo.linkedin,
      href: personalInfo.linkedin,
      icon: null,
      external: true,
      download: false,
    },
    {
      key: 'github',
      name: 'GitHub',
      label: 'GitHub',
      value: personalInfo.github,
      href: personalInfo.github,
      icon: null,
      external: true,
      download: false,
    },
    {
      key: 'resume',
      name: 'Resume',
      label: 'Resume',
      value: personalInfo.resumeUrl,
      href: personalInfo.resumeUrl,
      icon: <FileText className="h-3.5 w-3.5" aria-hidden="true" />,
      external: false,
      download: true,
    },
  ];

  return (
    <ul className="flex flex-wrap gap-2 font-mono text-xs" aria-label="Contact links">
      {items.map((item) => (
        <li key={item.key}>
          {isMissing(item.value) ? (
            <span className={`${chipBase} ${placeholderStyles}`}>
              {item.icon}
              <span>
                {item.name}: {item.value}
              </span>
            </span>
          ) : (
            <a
              href={item.href}
              className={`${chipBase} ${linkStyles}`}
              {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              {...(item.download ? { download: true } : {})}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.external && <ExternalLink className="h-3 w-3" aria-hidden="true" />}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}