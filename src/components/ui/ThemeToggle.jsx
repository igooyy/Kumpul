import { motion, useReducedMotion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '../../lib/format';

export default function ThemeToggle({ isDark, onToggle, compact = false, className = '' }) {
  const prefersReduced = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
      title={isDark ? 'Mode terang' : 'Mode gelap'}
      className={cn(
        'relative inline-flex items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-a)] cursor-pointer shrink-0',
        compact ? 'h-9 w-9' : 'h-10 w-10',
        className
      )}
    >
      <motion.span
        key={isDark ? 'moon' : 'sun'}
        initial={prefersReduced ? false : { rotate: -70, scale: 0.65, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center justify-center"
      >
        {isDark ? (
          <Moon className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
        ) : (
          <Sun className={compact ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
        )}
      </motion.span>
    </button>
  );
}
