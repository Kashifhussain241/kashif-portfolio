import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { ProjectAccordion } from '../../components/ProjectAccordion/ProjectAccordion';
import { projects } from '../../data/projects';

export function Projects() {
  return (
    <section id="projects" className="px-5 py-10 sm:px-8" aria-labelledby="projects-heading">
      <SectionReveal>
        <div className="flex items-baseline justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
            <h2
              id="projects-heading"
              className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]"
            >
              Projects
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">
            {projects.length} projects
          </span>
        </div>

        <div className="mt-4 border-t border-[var(--grid-border)]">
          {projects.map((project, idx) => (
            <ProjectAccordion key={project.id} project={project} defaultOpen={idx === 0} />
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
