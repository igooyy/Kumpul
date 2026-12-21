import { Check } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../data/content';
import { cn } from '../../lib/format';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

function StepVisual({ type }) {
  if (type === 'plan') {
    return (
      <div className="rounded-[22px] border border-[var(--glass-border)] bg-[var(--surface-subtle)] p-5 space-y-3">
        <p className="text-xs font-medium text-[var(--text-muted)]">Draf Plan Baru</p>
        <div className="rounded-xl bg-[var(--bg-canvas-elevated)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)]">
          Nongkrong Akhir Pekan · Blok M
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-xl border border-[var(--glass-border)] px-3 py-2 text-[var(--text-secondary)]">
            3 opsi tempat
          </div>
          <div className="rounded-xl border border-[var(--glass-border)] px-3 py-2 text-[var(--text-secondary)]">
            Deadline 18.00
          </div>
        </div>
      </div>
    );
  }

  if (type === 'vote') {
    return (
      <div className="rounded-[22px] border border-[var(--glass-border)] bg-[var(--surface-subtle)] p-5 space-y-3">
        <p className="text-xs font-medium text-[var(--text-muted)]">Hasil Voting Terkunci</p>
        {[
          { label: 'Kopi Tuku', pct: 68, top: true },
          { label: 'Ramen Alley', pct: 22, top: false },
          { label: 'Warkop 24h', pct: 10, top: false },
        ].map((row) => (
          <div key={row.label} className="space-y-1">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-[var(--text-primary)]">{row.label}</span>
              <span className="tabular-nums text-[var(--text-muted)]">{row.pct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[var(--bg-canvas-elevated)] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${row.pct}%`,
                  background: row.top
                    ? 'linear-gradient(90deg, var(--accent-lime), var(--accent-b))'
                    : 'var(--text-muted)',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-[22px] border border-[var(--glass-border)] bg-[var(--surface-subtle)] p-5 space-y-3">
      <p className="text-xs font-medium text-[var(--text-muted)]">Status Patungan</p>
      {[
        { name: 'Raka', amount: 'Rp 52.000', done: true },
        { name: 'Nadia', amount: 'Rp 52.000', done: true },
        { name: 'Bima', amount: 'Rp 52.000', done: false },
      ].map((row) => (
        <div
          key={row.name}
          className="flex items-center justify-between rounded-xl bg-[var(--bg-canvas-elevated)] px-3.5 py-2.5 text-sm"
        >
          <span className="font-medium text-[var(--text-primary)]">{row.name}</span>
          <span className="inline-flex items-center gap-2">
            <span className="text-xs tabular-nums text-[var(--text-secondary)]">
              {row.amount}
            </span>
            <span
              className={cn(
                'text-xs font-semibold',
                row.done ? 'text-emerald-600 dark:text-[#b8ff4a]' : 'text-amber-600 dark:text-amber-300'
              )}
            >
              {row.done ? 'Lunas' : 'Pending'}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

export default function HowItWorks() {
  return (
    <Section id="cara-kerja">
      <Reveal className="max-w-[660px]">
        <p className="text-sm font-medium text-[var(--text-muted)]">
          Cara kerja · Tiga langkah simpel
        </p>
        <h2 className="mt-2 font-display text-balance text-[clamp(2rem,4.5vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]">
          Dari chat berantakan ke meja kopi dalam 3 kartu.
        </h2>
      </Reveal>

      <div className="mt-12 space-y-6 md:space-y-10 pb-8">
        {HOW_IT_WORKS_STEPS.map((item, idx) => {
          const topOffset = 92 + idx * 24;
          return (
            <div
              key={item.step}
              className="md:sticky"
              style={{ top: `${topOffset}px`, zIndex: 10 + idx }}
            >
              <div
                className={cn(
                  'glass-pill rounded-[30px] p-6 sm:p-8 lg:p-10',
                  idx === 1 && 'border-[var(--accent-a)]/40',
                  idx === 2 && 'neo-shadow border-2 border-[#111420] dark:border-[#b8ff4a]/70'
                )}
              >
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-7">
                    <span className="font-display text-4xl sm:text-5xl font-extrabold chrome-text tabular-nums">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[var(--text-primary)]">
                      {item.subtitle}
                    </p>
                    <p className="mt-3 max-w-[54ch] text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {item.body}
                    </p>

                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                      {item.highlights.map((point) => (
                        <li
                          key={point}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-primary)]"
                        >
                          <Check
                            aria-hidden="true"
                            className="h-4 w-4 text-[var(--accent-lime)]"
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="md:col-span-5">
                    <StepVisual type={item.previewType} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
