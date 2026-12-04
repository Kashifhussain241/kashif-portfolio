import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { TechIconWall } from '../../components/TechIconWall/TechIconWall';
import { skillGroups } from '../../data/skills';

export function Skills() {
  return (
    <section id="skills" className="px-5 py-10 sm:px-8" aria-labelledby="skills-heading">
      <SectionReveal>
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
            <h2
              id="skills-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]"
            >
              Technical Skills
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
            Hover or focus for names
          </span>
        </div>

        <div className="mt-5">
          <TechIconWall groups={skillGroups} />
        </div>
      </SectionReveal>
    </section>
  );
}
