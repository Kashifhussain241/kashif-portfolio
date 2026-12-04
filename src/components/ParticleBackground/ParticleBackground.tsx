interface Particle {
  top: string;
  left: string;
  size: number;
  green?: boolean;
  delay: string;
}

const PARTICLES: Particle[] = [
  { top: '8%', left: '12%', size: 3, delay: '0s' },
  { top: '14%', left: '84%', size: 4, green: true, delay: '0.6s' },
  { top: '26%', left: '6%', size: 3, delay: '1.2s' },
  { top: '34%', left: '92%', size: 3, delay: '0.4s' },
  { top: '48%', left: '18%', size: 4, green: true, delay: '1.8s' },
  { top: '57%', left: '78%', size: 3, delay: '0.9s' },
  { top: '69%', left: '9%', size: 3, delay: '1.5s' },
  { top: '76%', left: '88%', size: 4, green: true, delay: '0.3s' },
  { top: '88%', left: '22%', size: 3, delay: '1.1s' },
  { top: '92%', left: '71%', size: 3, delay: '2.1s' },
];

export function ParticleBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="animate-pulse-subtle absolute rounded-full"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            backgroundColor: p.green ? 'var(--accent-green)' : 'var(--text-secondary)',
            opacity: p.green ? 0.5 : 0.25,
          }}
        />
      ))}
    </div>
  );
}

