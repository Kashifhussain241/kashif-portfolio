import { useState } from 'react';
import type { SkillGroup, SkillItem } from '../../data/skills';
import { SkillCategory } from './SkillCategory';

interface TechIconWallProps {
  groups: SkillGroup[];
}

export function TechIconWall({ groups }: TechIconWallProps) {
  const [selectedItem, setSelectedItem] = useState<SkillItem | null>(
    groups[0]?.items[4] ?? null // Default to React for immediate context on load
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
        {groups.map((group) => (
          <SkillCategory
            key={group.category}
            group={group}
            selectedItem={selectedItem}
            onSelectItem={setSelectedItem}
          />
        ))}
      </div>

      {selectedItem && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-surface-tint)]/60 px-3.5 py-2.5"
          aria-live="polite"
        >
          <div className="flex items-center gap-2.5">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: selectedItem.brandColor }}
            />
            <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
              {selectedItem.name}
            </span>
            <span className="text-xs text-[var(--text-secondary)]">
              — {selectedItem.description}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-green-deep)]">
            Selected
          </span>
        </div>
      )}
    </div>
  );
}
