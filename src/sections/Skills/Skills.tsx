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
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                Stack &amp; Tooling
              </span>
            </div>
            <h2
              id="skills-heading"
              className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
            >
              Technical Skills
            </h2>
            <p className="mt-2 max-w-[60ch] text-[14px] leading-[1.6] text-[var(--text-secondary)] sm:text-[15px]">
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
