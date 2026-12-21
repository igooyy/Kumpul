import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/content';
import { cn } from '../../lib/format';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

export default function FAQ() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);
  const prefersReduced = useReducedMotion();

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="faq">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Tanya jawab · Singkat & jujur
          </p>
          <h2 className="mt-2 font-display text-balance text-[clamp(2rem,4.2vw,3.1rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]">
            Yang sering ditanyain sebelum gas.
          </h2>
          <p className="mt-4 max-w-[40ch] text-base leading-relaxed text-[var(--text-secondary)]">
            Masih ragu soal patungan atau teman yang hobi bilang “terserah”? Cek jawaban di samping.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7 space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className="glass-surface rounded-[24px] px-5 sm:px-6 transition-colors"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)]">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] transition-transform duration-200',
                      isOpen && 'rotate-45 bg-[var(--accent-lime)] text-[#111420] border-[#111420]'
                    )}
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]"
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </Section>
  );
}
