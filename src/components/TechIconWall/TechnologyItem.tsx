import { motion } from 'framer-motion';
import { useState } from 'react';
import type { SkillItem } from '../../data/skills';
import { staggerItem } from '../MotionPrimitives/MotionPrimitives';
import { TechnologyTooltip } from './TechnologyTooltip';

interface TechnologyItemProps {
  item: SkillItem;
  isSelected: boolean;
  onSelect: (item: SkillItem) => void;
}

export function TechnologyItem({ item, isSelected, onSelect }: TechnologyItemProps) {
  const [hovered, setHovered] = useState(false);

  const handleActivate = () => {
    setHovered(true);
    onSelect(item);
  };

  return (
    <motion.div variants={staggerItem} className="relative">
      <TechnologyTooltip
        visible={hovered}
        name={item.name}
        description={item.description}
      />

      <motion.button
        type="button"
        whileHover={{ y: -2, scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={handleActivate}
        onMouseLeave={() => setHovered(false)}
        onFocus={handleActivate}
        onBlur={() => setHovered(false)}
        onClick={() => onSelect(item)}
        aria-pressed={isSelected}
        aria-label={`${item.name}: ${item.description}`}
        className={`group flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border transition-colors duration-200 sm:h-12 sm:w-12 ${
          isSelected
            ? 'border-[var(--accent-green)] bg-[var(--bg-surface-tint)] ring-2 ring-[var(--accent-green)]/25 shadow-[var(--shadow-card)]'
            : 'border-[var(--grid-border)] bg-[var(--bg-main)] shadow-[var(--shadow-subtle)] hover:border-[var(--accent-green)] hover:bg-[var(--bg-surface-tint)] hover:shadow-[var(--shadow-card)]'
        }`}
      >
        {item.svgPath ? (
          <svg
            viewBox="0 0 24 24"
            className="h-[22px] w-[22px] transition-transform duration-200 group-hover:scale-110"
            style={{
              fill: item.brandColor,
              opacity: hovered || isSelected ? 1 : 0.85,
            }}
            aria-hidden="true"
          >
            <path d={item.svgPath} />
          </svg>
        ) : (
          <span
            className="font-mono text-xs font-semibold tracking-tight transition-transform duration-200 group-hover:scale-105"
            style={{
              color: item.brandColor,
              opacity: hovered || isSelected ? 1 : 0.88,
            }}
          >
            {item.badge}
          </span>
        )}
      </motion.button>
    </motion.div>
  );
}
