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
          transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2.5 hidden w-52 -translate-x-1/2 rounded-[var(--radius-md)] border border-[var(--accent-green)]/35 bg-[var(--bg-surface)] p-2.5 text-left shadow-[var(--shadow-card)] sm:block"
        >
          <p className="font-mono text-[11px] font-semibold text-[var(--accent-green-deep)]">
            {name}
          </p>
          <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">
            {description}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

