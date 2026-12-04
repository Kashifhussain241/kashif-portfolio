import { motion } from 'framer-motion';
import { Database, Layout, Palette, Server, Wrench } from 'lucide-react';
import type { CategoryIconKey, SkillGroup, SkillItem } from '../../data/skills';
import { staggerContainer } from '../MotionPrimitives/MotionPrimitives';
import { TechnologyItem } from './TechnologyItem';

interface SkillCategoryProps {
  group: SkillGroup;
  selectedItem: SkillItem | null;
  onSelectItem: (item: SkillItem) => void;
}

const CATEGORY_ICONS: Record<CategoryIconKey, typeof Layout> = {
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  design: Palette,
};

export function SkillCategory({ group, selectedItem, onSelectItem }: SkillCategoryProps) {
  const Icon = CATEGORY_ICONS[group.icon];

  return (
    <div
      className={`group/card relative flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--grid-border)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-subtle)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-green)]/50 hover:shadow-[var(--shadow-card)] sm:p-5 ${
        group.spanWide ? 'md:col-span-2' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--accent-green)]/25 bg-[var(--bg-surface-tint)] text-[var(--accent-green-deep)] transition-colors group-hover/card:border-[var(--accent-green)]">
              <Icon className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-medium text-[var(--accent-gold)]">
                  {group.index}
                </span>
                <h3 className="text-sm font-bold tracking-[-0.01em] text-[var(--text-primary)]">
                  {group.category}
                </h3>
              </div>
              <p className="mt-1 text-[13px] font-normal leading-[1.5] text-[var(--text-secondary)]">
                {group.description}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-[var(--radius-sm)] border border-[var(--grid-border)] bg-[var(--bg-main)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]">
            {group.items.length}
          </span>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-4 flex flex-wrap gap-2.5"
        >
          {group.items.map((item) => (
            <TechnologyItem
              key={item.name}
              item={item}
              isSelected={selectedItem?.name === item.name}
              onSelect={onSelectItem}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

