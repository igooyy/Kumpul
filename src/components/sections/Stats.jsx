import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { STATS_DATA } from '../../data/content';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

function Counter({ value, prefix = '', suffix = '', decimals = 0 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || started) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    if (prefersReduced || value === 0) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const duration = 950;
    const startTime = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [started, value, prefersReduced]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <Section className="py-14 sm:py-20">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS_DATA.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.06}>
            <GlassCard className="h-full p-6">
              <p className="font-display text-4xl sm:text-[2.6rem] font-extrabold leading-none chrome-text">
                <Counter
                  value={item.value}
                  prefix={item.prefix}
                  suffix={item.suffix}
                  decimals={item.decimals}
                />
              </p>
              <p className="mt-3 text-base font-bold text-[var(--text-primary)]">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{item.context}</p>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
