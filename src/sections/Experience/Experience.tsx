import { ExperienceItem } from '../../components/ExperienceItem/ExperienceItem';
import { experiences } from '../../data/experience';

export function Experience() {
  return (
    <section id="experience" className="px-5 py-8 sm:px-8" aria-labelledby="experience-heading">
      <div className="flex items-baseline justify-between">
        <h2 id="experience-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          Experience
        </h2>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          {experiences.length} roles
        </span>
      </div>

      <div className="mt-3 border-t border-[var(--grid-border)]">
        {experiences.map((item, idx) => (
          <ExperienceItem key={item.id} item={item} defaultOpen={idx === 0} />
        ))}
      </div>
    </section>
  );
}

