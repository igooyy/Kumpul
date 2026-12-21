import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useMediaCapability } from '../../hooks/useMediaCapability';
import { cn } from '../../lib/format';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  magnetic = false,
  neo = false,
  icon: Icon,
  className = '',
  as = 'button',
  href,
  onClick,
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const { isFinePointer } = useMediaCapability();
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.4 });

  const enableMagnetic = magnetic && isFinePointer && !prefersReduced;

  const handleMouseMove = (event) => {
    if (!enableMagnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.18);
    y.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm min-h-[40px]',
    md: 'px-6 py-3 text-sm sm:text-base min-h-[44px]',
    lg: 'px-8 py-4 text-base sm:text-lg min-h-[52px]',
  };

  const variantStyles = {
    primary:
      'bg-[#111420] text-[#faf8f2] dark:bg-[#b8ff4a] dark:text-[#070b16] border-2 border-[#111420] dark:border-[#070b16] font-semibold',
    secondary:
      'glass-pill text-[var(--text-primary)] border border-[var(--glass-border)] font-medium hover:border-[var(--accent-a)]',
    ghost:
      'bg-transparent text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] font-medium',
    holo:
      'bg-gradient-to-r from-[#b8ff4a] via-[#38e8ff] to-[#ff6bd6] text-[#070b16] border-2 border-[#070b16] font-bold',
  };

  const sharedClass = cn(
    'group relative inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap shrink-0 overflow-hidden cursor-pointer select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--accent-a)] disabled:opacity-50 disabled:pointer-events-none',
    sizeStyles[size],
    variantStyles[variant],
    neo && 'neo-shadow neo-shadow-hover',
    className
  );

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
        {Icon && (
          <Icon
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
          />
        )}
      </span>
    </>
  );

  const MotionTag = as === 'a' ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      href={as === 'a' ? href : undefined}
      type={as === 'button' ? type : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={enableMagnetic ? { x: springX, y: springY } : undefined}
      whileTap={prefersReduced ? undefined : { scale: 0.95 }}
      className={sharedClass}
      {...props}
    >
      {innerContent}
    </MotionTag>
  );
}
