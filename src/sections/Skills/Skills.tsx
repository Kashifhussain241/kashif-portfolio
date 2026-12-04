import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { TechIconWall } from '../../components/TechIconWall/TechIconWall';
import { skillGroups } from '../../data/skills';

const TOTAL_SKILLS = skillGroups.reduce((sum, group) => sum + group.items.length, 0);

export function Skills() {
  return (
    <section id="skills" className="px-5 py-10 sm:px-8" aria-labelledby="skills-heading">
      <SectionReveal>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
              <h2
                id="skills-heading"
                className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]"
              >
                Technical Skills
              </h2>
            </div>
            <p className="mt-2 max-w-[60ch] text-sm text-[var(--text-primary)]">
              Core languages, frameworks, databases, and developer tools used across full-stack
              web applications.
            </p>
          </div>

          <span className="shrink-0 font-mono text-[11px] text-[var(--text-secondary)]">
            {skillGroups.length} categories · {TOTAL_SKILLS} technologies
          </span>
        </div>

        <div className="mt-6">
          <TechIconWall groups={skillGroups} />
        </div>
      </SectionReveal>
    </section>
  );
}
