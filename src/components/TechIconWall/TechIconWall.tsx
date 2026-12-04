import { motion } from 'framer-motion';
import type { SkillGroup } from '../../data/skills';
import { staggerContainer, staggerItem } from '../MotionPrimitives/MotionPrimitives';

interface TechIconWallProps {
  groups: SkillGroup[];
}

export function TechIconWall({ groups }: TechIconWallProps) {
  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <div
          key={group.category}
          className="flex flex-col gap-2.5 rounded-[var(--radius-md)] border border-[var(--grid-border)] bg-[var(--bg-surface)]/75 p-3.5 sm:flex-row sm:items-center sm:gap-4"
        >
          <span className="w-24 shrink-0 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
            {group.category}
          </span>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-wrap gap-2"
          >
            {group.items.map((item) => (
              <motion.div
                key={item.name}
                variants={staggerItem}
                title={item.name}
                aria-label={item.name}
                tabIndex={0}
                className="group flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] text-[var(--text-primary)] shadow-[var(--shadow-subtle)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-green)] hover:bg-[var(--bg-surface-tint)] hover:text-[var(--accent-green-deep)]"
              >
                {item.svgPath ? (
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current transition-transform duration-150 group-hover:scale-110"
                    aria-hidden="true"
                  >
                    <path d={item.svgPath} />
                  </svg>
                ) : (
                  <span className="font-mono text-[10px] font-semibold tracking-tight transition-transform duration-150 group-hover:scale-105">
                    {item.badge}
                  </span>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
