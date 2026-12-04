import { personalInfo } from '../../data/personalInfo';

export function About() {
  return (
    <section id="about" className="px-5 py-8 sm:px-8" aria-labelledby="about-heading">
      <h2 id="about-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
        About
      </h2>

      <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-primary)]">
        {personalInfo.aboutParagraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-5 border-t border-[var(--grid-border)] pt-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
          Core Focus
        </p>
        <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
          {personalInfo.careerHighlights.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 font-mono text-xs text-[var(--text-primary)]"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-green)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

