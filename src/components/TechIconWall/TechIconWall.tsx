import type { SkillGroup } from '../../data/skills';

interface TechIconWallProps {
  groups: SkillGroup[];
}

export function TechIconWall({ groups }: TechIconWallProps) {
  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <div key={group.category} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <span className="w-24 shrink-0 font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
            {group.category}
          </span>

          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <div
                key={item.name}
                title={item.name}
                aria-label={item.name}
                tabIndex={0}
                className="group flex h-9 w-9 items-center justify-center rounded border border-[var(--grid-border)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-green)] hover:text-[var(--accent-green)]"
              >
                {item.svgPath ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <path d={item.svgPath} />
                  </svg>
                ) : (
                  <span className="font-mono text-[10px] font-semibold tracking-tight transition-transform group-hover:scale-105">
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

