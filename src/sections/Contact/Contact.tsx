import { useState, type FormEvent } from 'react';
import { ContactLinks } from '../../components/ContactLinks/ContactLinks';
import { personalInfo } from '../../data/personalInfo';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'error' | 'info'; text: string } | null>(null);

  const hasEmail = !personalInfo.email.startsWith('[ADD');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in all fields before submitting.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    if (!hasEmail) {
      setStatus({
        type: 'info',
        text: 'Direct email address is not configured yet ([ADD EMAIL]). Please reach out via LinkedIn or GitHub above.',
      });
      return;
    }

    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(`From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`)}`;

    window.location.href = mailtoUrl;
    setStatus({
      type: 'info',
      text: 'Opening your default email client to send this message.',
    });
  };

  return (
    <section id="contact" className="px-5 py-8 sm:px-8" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
        Let&apos;s Connect
      </h2>

      <p className="mt-3 text-sm leading-relaxed text-[var(--text-primary)]">
        Interested in working together, discussing software development, or exploring new
        opportunities? Feel free to reach out.
      </p>

      <div className="mt-4">
        <ContactLinks />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 space-y-3 rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block font-mono text-[11px] text-[var(--text-secondary)]">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1 w-full rounded border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="block font-mono text-[11px] text-[var(--text-secondary)]">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full rounded border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block font-mono text-[11px] text-[var(--text-secondary)]">
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Project inquiry or collaboration"
            className="mt-1 w-full rounded border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block font-mono text-[11px] text-[var(--text-secondary)]">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            className="mt-1 w-full rounded border border-[var(--grid-border)] bg-[var(--bg-main)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent-green)] focus:outline-none"
          />
        </div>

        {status && (
          <p
            className={`font-mono text-[11px] ${
              status.type === 'error'
                ? 'text-red-600 dark:text-red-400'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            {status.text}
          </p>
        )}

        <button
          type="submit"
          className="rounded border border-[var(--text-primary)] bg-[var(--text-primary)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--bg-main)] transition-opacity hover:opacity-90"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

