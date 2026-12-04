import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'bubble' | 'pop' | 'ambient';
}

const PASTEL_COLORS = [
  '131, 169, 139', // Soft sage green
  '35, 122, 80',   // Light forest green
  '234, 217, 150', // Pastel yellow
  '242, 198, 170', // Warm peach
  '226, 165, 123', // Muted orange
  '232, 184, 196', // Soft pink
  '240, 232, 213', // Subtle cream
];

const MAX_PARTICLES = 90;
const AMBIENT_COUNT = 12;

export function CursorBubbleEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !hasFinePointer) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = [];

    const randomColor = () => PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)];

    // Seed subtle ambient particles
    for (let i = 0; i < AMBIENT_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.15 - Math.random() * 0.25,
        radius: 3 + Math.random() * 4,
        maxRadius: 7,
        alpha: 0.18 + Math.random() * 0.15,
        life: Math.random() * 400,
        maxLife: 400 + Math.random() * 300,
        color: randomColor(),
        kind: 'ambient',
      });
    }

    const spawnBubble = (x: number, y: number) => {
      if (particles.length >= MAX_PARTICLES) return;
      const offsetX = (Math.random() - 0.5) * 26;
      const offsetY = (Math.random() - 0.5) * 26;
      const baseRadius = 4 + Math.random() * 7;
      particles.push({
        x: x + offsetX,
        y: y + offsetY,
        vx: (Math.random() - 0.5) * 0.55,
        vy: -0.45 - Math.random() * 0.85,
        radius: baseRadius,
        maxRadius: baseRadius * (1.25 + Math.random() * 0.35),
        alpha: 0.38 + Math.random() * 0.22,
        life: 0,
        maxLife: 48 + Math.random() * 28,
        color: randomColor(),
        kind: 'bubble',
      });
    };

    const spawnPopBurst = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= MAX_PARTICLES) break;
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
        const speed = 1.1 + Math.random() * 1.6;
        const baseRadius = 2.5 + Math.random() * 3.5;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.3,
          radius: baseRadius,
          maxRadius: baseRadius * 1.6,
          alpha: 0.5,
          life: 0,
          maxLife: 28 + Math.random() * 16,
          color: randomColor(),
          kind: 'pop',
        });
      }
    };

    let lastSpawn = 0;
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.hypot(dx, dy);

      if (now - lastSpawn < 28) return;
      lastSpawn = now;
      lastX = e.clientX;
      lastY = e.clientY;

      const count = dist > 35 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        spawnBubble(e.clientX, e.clientY);
      }

      if (dist > 55 && Math.random() < 0.35) {
        spawnPopBurst(e.clientX, e.clientY, 4);
      }
    };

    const handleClick = (e: MouseEvent) => {
      spawnPopBurst(e.clientX, e.clientY, 7);
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;

        if (p.kind === 'ambient') {
          if (p.y < -20) p.y = height + 20;
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2);
          grad.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        const progress = p.life / p.maxLife;
        if (progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        // Smooth ease-out expansion and fade
        const eased = 1 - Math.pow(1 - progress, 2);
        const currentRadius = p.radius + (p.maxRadius - p.radius) * eased;
        const currentAlpha = p.alpha * (1 - progress);

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          currentRadius * 0.15,
          p.x,
          p.y,
          currentRadius * 1.4
        );
        grad.addColorStop(0, `rgba(${p.color}, ${currentAlpha})`);
        grad.addColorStop(0.65, `rgba(${p.color}, ${currentAlpha * 0.45})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5]"
    />
  );
}
