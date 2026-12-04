import { AnimatePresence, motion } from 'framer-motion';

interface TechnologyTooltipProps {
  visible: boolean;
  name: string;
  description: string;
}

export function TechnologyTooltip({ visible, name, description }: TechnologyTooltipProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="tooltip"
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 4, scale: 0.96 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2.5 hidden w-56 -translate-x-1/2 rounded-[var(--radius-md)] border border-[var(--accent-green)]/40 bg-[var(--bg-surface)] p-3 text-left shadow-[var(--shadow-card)] sm:block"
        >
          <p className="font-mono text-xs font-semibold text-[var(--accent-green-deep)]">
            {name}
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
