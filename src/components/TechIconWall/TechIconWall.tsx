import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import type { SkillGroup, SkillItem } from '../../data/skills';
import { SkillCategory } from './SkillCategory';

interface TechIconWallProps {
  groups: SkillGroup[];
}

export function TechIconWall({ groups }: TechIconWallProps) {
  const [selectedItem, setSelectedItem] = useState<SkillItem | null>(
    groups[0]?.items[4] ?? null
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
          className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--accent-green)]/30 bg-[var(--bg-surface-tint)]/65 px-4 py-3 shadow-[var(--shadow-subtle)]"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedItem.name}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: selectedItem.brandColor }}
                />
                <span className="text-[13px] font-semibold text-[var(--text-primary)]">
                  {selectedItem.name}
                </span>
                <span className="text-xs font-normal leading-relaxed text-[var(--text-secondary)]">
                  — {selectedItem.description}
                </span>
              </div>

              <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-green-deep)]">
                Selected
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
