import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface IntroPhrase {
  text: string;
  highlight: string;
}

const PHRASES: IntroPhrase[] = [
  { text: "I'm Kashif.", highlight: 'Kashif.' },
  { text: 'Full-Stack Developer.', highlight: 'Developer.' },
  { text: 'Building Digital Experiences.', highlight: 'Digital' },
  { text: 'Turning Ideas Into Reality.', highlight: 'Reality.' },
];

const REVEAL_MS = 900;
const HOLD_MS = 1500;
const DISAPPEAR_MS = 700;
const TRANSITION_MS = 300;
const CYCLE_MS = REVEAL_MS + HOLD_MS + DISAPPEAR_MS + TRANSITION_MS;

const PARTICLE_OFFSETS = [
  { x: -120, y: -18, delay: 0 },
  { x: -75, y: 14, delay: 0.08 },
  { x: -30, y: -22, delay: 0.14 },
  { x: 25, y: 16, delay: 0.05 },
  { x: 70, y: -16, delay: 0.12 },
  { x: 115, y: 12, delay: 0.18 },
];

export function HeroIntroAnimation() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % PHRASES.length);
    }, CYCLE_MS);

    return () => window.clearInterval(id);
  }, []);

  const current = PHRASES[index];
  const words = current.text.split(' ');

  return (
    <div
      className="pointer-events-none relative mb-8 flex min-h-[3.5rem] w-full items-center justify-center overflow-hidden text-center sm:min-h-[4.25rem]"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.text}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: 'blur(8px)',
            transition: { duration: DISAPPEAR_MS / 1000, ease: [0.22, 1, 0.36, 1] },
          }}
          className="relative flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-2"
        >
          {/* Subtle glowing particles during reveal & dissolve */}
          {PARTICLE_OFFSETS.map((p, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, x: p.x * 0.6, y: p.y + 8, scale: 0.4 }}
              animate={{
                opacity: [0, 0.7, 0],
                x: p.x,
                y: p.y - 10,
                scale: [0.4, 1.15, 0.3],
              }}
              transition={{
                duration: 1.4,
                delay: p.delay,
                ease: 'easeOut',
              }}
              className="absolute h-1.5 w-1.5 rounded-full bg-[var(--accent-green)] blur-[0.5px]"
              aria-hidden="true"
            />
          ))}

          {words.map((word, wIdx) => {
            const isHighlighted = word === current.highlight;
            return (
              <motion.span
                key={`${current.text}-${wIdx}`}
                initial={{
                  opacity: 0,
                  y: 10,
                  scale: 0.94,
                  filter: 'blur(10px)',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                }}
                transition={{
                  duration: REVEAL_MS / 1000,
                  delay: wIdx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`font-semibold tracking-tight ${
                  isHighlighted
                    ? 'text-[var(--accent-green)]'
                    : 'text-[var(--text-primary)]'
                }`}
                style={{
                  fontSize: 'clamp(1.35rem, 3.2vw + 0.5rem, 2.5rem)',
                  lineHeight: 1.15,
                }}
              >
                {word}
              </motion.span>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
