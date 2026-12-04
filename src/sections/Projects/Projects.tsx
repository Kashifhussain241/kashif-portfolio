import { SectionReveal } from '../../components/MotionPrimitives/MotionPrimitives';
import { ProjectAccordion } from '../../components/ProjectAccordion/ProjectAccordion';
import { projects } from '../../data/projects';

export function Projects() {
  return (
    <section id="projects" className="px-5 py-10 sm:px-8" aria-labelledby="projects-heading">
      <SectionReveal>
        <div className="flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-green)]" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                Work
              </span>
            </div>
            <h2
              id="projects-heading"
              className="mt-2 font-bold tracking-[-0.03em] text-[var(--text-primary)]"
              style={{ fontSize: 'var(--heading-md)', lineHeight: 1.2 }}
            >
              Selected Projects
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
