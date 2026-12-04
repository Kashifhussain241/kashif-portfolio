import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { personalInfo } from '../../data/personalInfo';

export function About() {
  return (
    <section id="about" className="px-5 py-10 sm:px-8" aria-labelledby="about-heading">
      <SectionReveal>
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
            About
          </span>
        </div>

        <h2
          id="about-heading"
          className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
          style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
        >
          About Me
        </h2>

        <div className="mt-4 max-w-[66ch] space-y-4 text-[15px] font-normal leading-[1.7] text-[var(--text-primary)] sm:text-base">
          {personalInfo.aboutParagraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 border-t border-[var(--grid-border)] pt-5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
            Core Focus
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {personalInfo.careerHighlights.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-[var(--radius-sm)] border border-transparent px-2 py-1.5 text-[13px] font-medium leading-[1.6] text-[var(--text-primary)] transition-colors hover:border-[var(--grid-border)] hover:bg-[var(--bg-surface)] sm:text-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-green)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}
