interface DottedMatrixProps {
  className?: string;
}

export function DottedMatrix({ className = '' }: DottedMatrixProps) {
  return (
    <div
      className={`dotted-matrix-bg pointer-events-none absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}

