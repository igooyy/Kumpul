import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useMediaCapability } from '../../hooks/useMediaCapability';
import { cn } from '../../lib/format';

export default function GlassCard({
  children,
  className = '',
  tilt = false,
  neo = false,
  strong = false,
  as = 'div',
  ...props
}) {
  const ref = useRef(null);
  const { isFinePointer } = useMediaCapability();
  const prefersReduced = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRX = useSpring(rotateX, { stiffness: 220, damping: 20, mass: 0.5 });
  const springRY = useSpring(rotateY, { stiffness: 220, damping: 20, mass: 0.5 });

  const enableTilt = tilt && isFinePointer && !prefersReduced;

  const handleMouseMove = (event) => {
    if (!enableTilt || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 7);
    rotateY.set((px - 0.5) * 7);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        enableTilt
          ? {
              rotateX: springRX,
              rotateY: springRY,
              transformPerspective: 900,
              willChange: 'transform',
            }
          : undefined
      }
      className={cn(
        strong ? 'glass-pill' : 'glass-surface',
        'rounded-[28px]',
        neo && 'neo-shadow',
        className
      )}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
