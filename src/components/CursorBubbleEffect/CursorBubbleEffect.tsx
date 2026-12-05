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

// NEW: tiny black dots that flow up the left and right sides
interface SideDot {
  x: number;
  y: number;
  vy: number;
  ix: number; // extra push from the cursor (decays over time)
  iy: number;
  radius: number;
  alpha: number;
  phase: number;
  sway: number;
  side: -1 | 1; // -1 = left edge, 1 = right edge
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

// NEW: side dot settings
const DOT_COUNT = 34;
const DOT_COLOR = '15, 15, 15';
const DOT_CURSOR_RADIUS = 150; // how far the cursor pushes the dots

export function CursorBubbleEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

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

    /* ---------- NEW: tiny black dots on both sides ---------- */
    // (kept in their own array so they never affect MAX_PARTICLES or the bubbles)

    const rand = (a: number, b: number) => a + Math.random() * (b - a);

    // width of each side strip where the black dots live
    const sideWidth = () => Math.min(Math.max(width * 0.14, 50), 200);

    const dotX = (side: -1 | 1) => {
      const w = sideWidth();
      return side === -1 ? rand(4, w) : rand(width - w, width - 4);
    };

    const dots: SideDot[] = [];
    for (let i = 0; i < DOT_COUNT; i++) {
      const side: -1 | 1 = Math.random() < 0.5 ? -1 : 1;
      dots.push({
        x: dotX(side),
        y: rand(0, height),
        vy: -rand(0.2, 0.6),
        ix: 0,
        iy: 0,
        radius: rand(1.4, 2.8),
        alpha: rand(0.55, 0.9),
        phase: rand(0, Math.PI * 2),
        sway: rand(0.4, 1),
        side,
      });
    }

    let dotMouseX = -9999;
    let dotMouseY = -9999;
    let tick = 0;

    const onDotMove = (e: MouseEvent) => {
      dotMouseX = e.clientX;
      dotMouseY = e.clientY;
    };
    const onDotLeave = (e: MouseEvent) => {
      // only when the pointer really leaves the window
      if (!e.relatedTarget) {
        dotMouseX = -9999;
        dotMouseY = -9999;
      }
    };
    const onDotResize = () => {
      for (const d of dots) d.x = dotX(d.side);
    };

    window.addEventListener('mousemove', onDotMove, { passive: true });
    document.addEventListener('mouseout', onDotLeave, { passive: true });
    window.addEventListener('resize', onDotResize, { passive: true });

    const drawDots = () => {
      tick += 1;
      const sw = sideWidth();

      for (const d of dots) {
        // cursor pushes nearby dots away, then they ease back
        const dx = d.x - dotMouseX;
        const dy = d.y - dotMouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < DOT_CURSOR_RADIUS && dist > 0.01) {
          const force = (1 - dist / DOT_CURSOR_RADIUS) * 0.9;
          d.ix += (dx / dist) * force;
          d.iy += (dy / dist) * force;
        }
        d.ix *= 0.93;
        d.iy *= 0.93;

        // gentle sway + soft pull back toward its side strip
        const centerLine = d.side === -1 ? sw * 0.5 : width - sw * 0.5;
        const pull = (centerLine - d.x) * 0.002;
        const vx = Math.sin(tick * 0.015 + d.phase) * 0.25 * d.sway + pull;

        d.x += vx + d.ix;
        d.y += d.vy + d.iy;

        // re-enter from the bottom of the same side
        if (d.y < -20) {
          d.y = height + 20;
          d.x = dotX(d.side);
          d.ix = 0;
          d.iy = 0;
        }
        if (d.y > height + 60) d.y = height + 20;

        const twinkle = 0.8 + Math.sin(tick * 0.03 + d.phase) * 0.2;
        ctx.fillStyle = `rgba(${DOT_COLOR}, ${d.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    /* ---------- Original bubbles (unchanged) ---------- */

    const spawnBubble = (x: number, y: number) => {
      if (particles.length >= MAX_PARTICLES) return;
      const offsetX = (Math.random() - 0.5) * 28;
      const offsetY = (Math.random() - 0.5) * 28;
      const baseRadius = 6 + Math.random() * 9;
      particles.push({
        x: x + offsetX,
        y: y + offsetY,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -0.6 - Math.random() * 0.9,
        radius: baseRadius,
        maxRadius: baseRadius * (1.3 + Math.random() * 0.4),
        alpha: 0.6 + Math.random() * 0.25,
        life: 0,
        maxLife: 52 + Math.random() * 28,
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

      // NEW: draw the side dots first
      drawDots();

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

      // NEW: dot listeners cleanup
      window.removeEventListener('mousemove', onDotMove);
      document.removeEventListener('mouseout', onDotLeave);
      window.removeEventListener('resize', onDotResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}