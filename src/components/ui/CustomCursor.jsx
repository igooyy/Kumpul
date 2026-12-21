import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useMediaCapability } from '../../hooks/useMediaCapability';

export default function CustomCursor() {
  const { isFinePointer } = useMediaCapability();
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (!isFinePointer || prefersReduced) return;

    const handleMove = (event) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [isFinePointer, prefersReduced, cursorX, cursorY]);

  if (!isFinePointer || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="custom-cursor-layer pointer-events-none fixed inset-0 z-50"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.2s ease' }}
    >
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border border-[var(--accent-a)]/70 mix-blend-difference"
      />
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          willChange: 'transform',
        }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--accent-lime)]"
      />
    </div>
  );
}
