import { TechIconWall } from '../../components/TechIconWall/TechIconWall';
import { skillGroups } from '../../data/skills';

export function Skills() {
  return (
    <section id="skills" className="px-5 py-8 sm:px-8" aria-labelledby="skills-heading">
      <div className="flex items-baseline justify-between">
        <h2 id="skills-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          Technical Skills
        </h2>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          Hover or focus for names
        </span>
      </div>

      <div className="mt-5">
        <TechIconWall groups={skillGroups} />
      </div>
    </section>
  );
}

