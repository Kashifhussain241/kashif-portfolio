import { ProjectAccordion } from '../../components/ProjectAccordion/ProjectAccordion';
import { projects } from '../../data/projects';

export function Projects() {
  return (
    <section id="projects" className="px-5 py-8 sm:px-8" aria-labelledby="projects-heading">
      <div className="flex items-baseline justify-between">
        <h2 id="projects-heading" className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-secondary)]">
          Projects
        </h2>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          {projects.length} projects
        </span>
      </div>

      <div className="mt-3 border-t border-[var(--grid-border)]">
        {projects.map((project, idx) => (
          <ProjectAccordion key={project.id} project={project} defaultOpen={idx === 0} />
        ))}
      </div>
    </section>
  );
}

