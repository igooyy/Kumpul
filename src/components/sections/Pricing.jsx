import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_PLANS } from '../../data/content';
import { cn, formatRupiah } from '../../lib/format';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import Sticker from '../ui/Sticker';

export default function Pricing({ onOpenModal }) {
  const [annual, setAnnual] = useState(true);

  return (
    <Section id="harga">
      <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-[600px]">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Harga simpel · Tanpa biaya tersembunyi
          </p>
          <h2 className="mt-2 font-display text-balance text-[clamp(2rem,4.5vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]">
            Gratis buat mulai, hemat buat satu circle.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Pilih periode tagihan"
          className="inline-flex items-center gap-1 rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] p-1"
        >
          <button
            type="button"
            aria-pressed={!annual}
            onClick={() => setAnnual(false)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap',
              !annual
                ? 'bg-[var(--bg-canvas-elevated)] text-[var(--text-primary)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            Bulanan
          </button>
          <button
            type="button"
            aria-pressed={annual}
            onClick={() => setAnnual(true)}
            className={cn(
              'rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap',
              annual
                ? 'bg-[#111420] text-[#faf8f2] dark:bg-[#b8ff4a] dark:text-[#070b16]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            Tahunan -20%
          </button>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
        {PRICING_PLANS.map((plan, idx) => {
          const price = annual ? plan.annualPrice : plan.monthlyPrice;

          const cardBody = (
            <div className="flex h-full flex-col p-7">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                    {plan.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {plan.tagline}
                  </p>
                </div>
                {plan.badge && (
                  <Sticker variant="stamp" label={plan.badge} rotate={6} className="shrink-0" />
                )}
              </div>

              <div className="mt-6 border-y border-[var(--surface-hairline)] py-5">
                <p className="font-display text-4xl font-extrabold tabular-nums text-[var(--text-primary)]">
                  {price === 0 ? 'Rp 0' : formatRupiah(price)}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {price === 0
                    ? 'Gratis selamanya'
                    : `per bulan${annual ? ', ditagih per tahun' : ''}`}
                </p>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-lime)]"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? 'primary' : 'secondary'}
                neo={plan.highlighted}
                className="mt-8 w-full"
                onClick={() => onOpenModal(`Pilih Paket ${plan.name}`)}
              >
                {plan.cta}
              </Button>
            </div>
          );

          return (
            <Reveal key={plan.id} delay={idx * 0.08} className="h-full">
              {plan.highlighted ? (
                <div className="holo-frame neo-shadow h-full">
                  <div className="holo-frame-inner h-full">{cardBody}</div>
                </div>
              ) : (
                <GlassCard className="h-full">{cardBody}</GlassCard>
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
