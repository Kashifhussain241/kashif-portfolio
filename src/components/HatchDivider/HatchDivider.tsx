interface HatchDividerProps {
  className?: string;
}

export function HatchDivider({ className = '' }: HatchDividerProps) {
  return <div className={`hatch-divider ${className}`} aria-hidden="true" />;
}

