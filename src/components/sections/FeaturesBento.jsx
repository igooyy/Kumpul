import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BellRing, Calendar, Check, Receipt, Users } from 'lucide-react';
import {
  CIRCLE_MEMBERS,
  RECAP_BARS,
  RECEIPT_DEMO_ITEMS,
  SCHEDULE_DEMO_DAYS,
  VOTE_DEMO_OPTIONS,
} from '../../data/content';
import { cn, formatRupiah, parseRupiahInput } from '../../lib/format';
import GlassCard from '../ui/GlassCard';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import Sticker from '../ui/Sticker';

function AnimatedRupiah({ value }) {
  const [display, setDisplay] = useState(value);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const startVal = display;
    const diff = value - startVal;
    if (Math.abs(diff) < 1) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const duration = 260;

    const frame = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(startVal + diff * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [value, prefersReduced]);

  return <span className="tabular-nums">{formatRupiah(display)}</span>;
}

export default function FeaturesBento() {
  // Interactive Voting demo
  const [selectedVote, setSelectedVote] = useState('v1');
  const totalVotes = VOTE_DEMO_OPTIONS.reduce(
    (sum, item) => sum + item.baseVotes + (selectedVote === item.id ? 1 : 0),
    0
  );

  // Interactive Schedule demo
  const [selectedDays, setSelectedDays] = useState(['sab']);
  const toggleDay = (id) => {
    setSelectedDays((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Interactive Split Bill Playground
  const [billInput, setBillInput] = useState('320000');
  const [people, setPeople] = useState(5);
  const [includeService, setIncludeService] = useState(true);

  const rawBill = parseRupiahInput(billInput);
  const finalBill = includeService ? Math.round(rawBill * 1.1) : rawBill;
  const perPerson = people > 0 ? Math.ceil(finalBill / people) : 0;

  return (
    <Section id="fitur">
      <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-[640px]">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Semua urusan nongkrong · Satu tempat rapi
          </p>
          <h2 className="mt-2 font-display text-balance text-[clamp(2rem,4.5vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]">
            Fitur yang bikin wacana langsung jadi jadwal fix.
          </h2>
        </div>
        <Sticker variant="stamp" label="GASPOL" rotate={6} className="self-start md:self-auto" />
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-6 lg:gap-6">
        {/* Card 1: Split Bill Playground (Large interactive) */}
        <Reveal className="md:col-span-4" delay={0.05}>
          <div id="split-bill" className="scroll-mt-28 h-full">
            <GlassCard tilt neo className="h-full p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Split Bill Playground
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                    Hitung patungan real-time
                  </h3>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-subtle)]">
                  <Receipt className="h-5 w-5 text-[var(--accent-lime)]" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-end">
                <div className="sm:col-span-7 space-y-5">
                  <div>
                    <label
                      htmlFor="bill-total-input"
                      className="block text-sm font-medium text-[var(--text-secondary)]"
                    >
                      Total tagihan (Rp)
                    </label>
                    <input
                      id="bill-total-input"
                      type="text"
                      inputMode="numeric"
                      value={billInput}
                      onChange={(e) => setBillInput(e.target.value.replace(/[^\d]/g, '').slice(0, 8))}
                      placeholder="320000"
                      className="mt-1.5 w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-4 py-3 font-display text-xl font-bold tabular-nums text-[var(--text-primary)] focus:border-[var(--accent-a)] focus:outline-none"
                    />
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {[150000, 320000, 580000, 1200000].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setBillInput(String(preset))}
                          className={cn(
                            'rounded-full border px-3 py-1 text-xs font-medium tabular-nums cursor-pointer transition-colors',
                            Number(billInput) === preset
                              ? 'border-[#111420] bg-[var(--accent-lime)] text-[#111420]'
                              : 'border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          )}
                        >
                          {preset >= 1000000 ? `${preset / 1000000}jt` : `${preset / 1000}rb`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm">
                      <label htmlFor="people-slider" className="font-medium text-[var(--text-secondary)]">
                        Jumlah orang
                      </label>
                      <span className="font-display text-lg font-bold tabular-nums text-[var(--text-primary)]">
                        {people} orang
                      </span>
                    </div>
                    <input
                      id="people-slider"
                      type="range"
                      min={2}
                      max={20}
                      value={people}
                      onChange={(e) => setPeople(Number(e.target.value))}
                      className="kumpul-slider mt-3"
                    />
                    <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[var(--text-muted)]">
                      <span>2</span>
                      <span>10</span>
                      <span>20</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    aria-pressed={includeService}
                    onClick={() => setIncludeService((prev) => !prev)}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-secondary)] cursor-pointer hover:text-[var(--text-primary)]"
                  >
                    <span
                      className={cn(
                        'inline-flex h-5 w-5 items-center justify-center rounded-md border transition-colors',
                        includeService
                          ? 'border-[#111420] bg-[var(--accent-lime)] text-[#111420]'
                          : 'border-[var(--glass-border)] bg-[var(--surface-subtle)]'
                      )}
                    >
                      {includeService && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                    </span>
                    Tambah pajak & servis 10%
                  </button>
                </div>

                {/* Live output box */}
                <div className="sm:col-span-5 rounded-[22px] bg-[#111420] p-5 text-[#faf8f2] dark:bg-[#070b16] border border-[var(--glass-border)]">
                  <p className="text-xs text-[#bcc5e0]">Per orang bayar</p>
                  <p
                    aria-live="polite"
                    className="mt-1.5 font-display text-3xl sm:text-[2.1rem] font-extrabold leading-none text-[#b8ff4a]"
                  >
                    <AnimatedRupiah value={perPerson} />
                  </p>
                  <div className="mt-4 space-y-1.5 border-t border-white/15 pt-3 text-xs text-[#bcc5e0]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="tabular-nums text-white">{formatRupiah(rawBill)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total akhir</span>
                      <span className="tabular-nums font-semibold text-white">
                        {formatRupiah(finalBill)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </div>
        </Reveal>

        {/* Card 2: Interactive Voting Tempat */}
        <Reveal className="md:col-span-2" delay={0.1}>
          <GlassCard tilt className="h-full p-6">
            <p className="text-xs font-medium text-[var(--text-muted)]">Voting Tempat</p>
            <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
              Klik buat ikut pilih
            </h3>
            <div className="mt-5 space-y-2.5">
              {VOTE_DEMO_OPTIONS.map((option) => {
                const count = option.baseVotes + (selectedVote === option.id ? 1 : 0);
                const pct = Math.round((count / totalVotes) * 100);
                const active = selectedVote === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedVote(option.id)}
                    className={cn(
                      'w-full rounded-2xl border p-3 text-left transition-colors cursor-pointer',
                      active
                        ? 'border-[var(--accent-a)] bg-[var(--accent-glow)]'
                        : 'border-[var(--glass-border)] bg-[var(--surface-subtle)] hover:border-[var(--accent-a)]/60'
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {option.name}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-[var(--text-primary)] shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{option.meta}</p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-canvas)]/60">
                      <motion.div
                        initial={false}
                        animate={{ scaleX: pct / 100 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full origin-left rounded-full"
                        style={{
                          background: active
                            ? 'linear-gradient(90deg, var(--accent-lime), var(--accent-b))'
                            : 'var(--text-muted)',
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </GlassCard>
        </Reveal>

        {/* Card 3: Cocokin Jadwal Circle */}
        <Reveal className="md:col-span-3" delay={0.12}>
          <GlassCard tilt className="h-full p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">Cocokin Jadwal</p>
                <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
                  Tandai hari kosongmu
                </h3>
              </div>
              <Calendar className="h-5 w-5 text-[var(--accent-b)]" aria-hidden="true" />
            </div>

            <div className="mt-5 grid grid-cols-5 gap-2">
              {SCHEDULE_DEMO_DAYS.map((slot) => {
                const picked = selectedDays.includes(slot.id);
                const totalFree = slot.free + (picked ? 1 : 0);
                return (
                  <button
                    key={slot.id}
                    type="button"
                    aria-pressed={picked}
                    onClick={() => toggleDay(slot.id)}
                    className={cn(
                      'flex flex-col items-center rounded-2xl border py-3 px-1 transition-colors cursor-pointer',
                      picked
                        ? 'border-[#111420] bg-[var(--accent-lime)] text-[#111420] shadow-[2px_2px_0_0_#111420]'
                        : 'border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-a)]'
                    )}
                  >
                    <span className="text-[11px] font-medium opacity-75">{slot.day}</span>
                    <span className="mt-0.5 font-display text-lg font-extrabold tabular-nums">
                      {slot.date}
                    </span>
                    <span className="mt-1 text-[10px] font-semibold tabular-nums">
                      {totalFree} bisa
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-[var(--text-secondary)]">
              Kamu pilih <strong className="tabular-nums text-[var(--text-primary)]">{selectedDays.length} hari</strong>. Irisan teramai otomatis naik ke atas.
            </p>
          </GlassCard>
        </Reveal>

        {/* Card 4: Struk Patungan Otomatis */}
        <Reveal className="md:col-span-3" delay={0.16}>
          <GlassCard tilt className="h-full p-6">
            <p className="text-xs font-medium text-[var(--text-muted)]">Struk Otomatis</p>
            <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
              Rapi kayak nota beneran
            </h3>
            <div className="mt-4 rounded-2xl border border-dashed border-[var(--glass-border)] bg-[var(--surface-subtle)] p-4">
              <div className="space-y-2 text-sm">
                {RECEIPT_DEMO_ITEMS.map((item) => (
                  <div key={item.name} className="flex items-center justify-between gap-2">
                    <span className="text-[var(--text-secondary)]">{item.name}</span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                      {formatRupiah(item.price)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--surface-hairline)] pt-3">
                <span className="text-sm font-bold text-[var(--text-primary)]">Total meja</span>
                <span className="font-display text-lg font-extrabold tabular-nums text-[var(--text-primary)]">
                  Rp 198.000
                </span>
              </div>
            </div>
          </GlassCard>
        </Reveal>

        {/* Card 5: Avatar Tumpuk Circle */}
        <Reveal className="md:col-span-2" delay={0.18}>
          <GlassCard className="h-full p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[var(--text-muted)]">Circle Aktif</p>
              <Users className="h-4 w-4 text-[var(--accent-c)]" aria-hidden="true" />
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
              Siapa aja yang ikut?
            </h3>
            <div className="mt-5 flex -space-x-3">
              {CIRCLE_MEMBERS.map((member) => (
                <span
                  key={member.initials}
                  title={member.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--bg-canvas-elevated)] font-display text-xs font-extrabold text-[#111420]"
                  style={{ backgroundColor: member.color }}
                >
                  {member.initials}
                </span>
              ))}
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--bg-canvas-elevated)] bg-[var(--surface-subtle)] font-display text-xs font-bold tabular-nums text-[var(--text-primary)]">
                +4
              </span>
            </div>
            <p className="mt-4 text-xs text-[var(--text-secondary)]">
              9 anggota tergabung · 7 udah centang siap berangkat.
            </p>
          </GlassCard>
        </Reveal>

        {/* Card 6: Anti-Wacana Reminder */}
        <Reveal className="md:col-span-2" delay={0.2}>
          <GlassCard className="h-full p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[var(--text-muted)]">Pengingat Santai</p>
              <BellRing className="h-4 w-4 text-[var(--accent-a)]" aria-hidden="true" />
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
              Anti ghosting H-1
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              Notifikasi H-1 dan 2 jam sebelum ketemu, lengkap dengan pin lokasi dan reminder patungan yang sopan.
            </p>
            <div className="mt-4 rounded-xl bg-[var(--surface-subtle)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)]">
              “Besok jam 19.00 jadi ya! Meja udah aman.”
            </div>
          </GlassCard>
        </Reveal>

        {/* Card 7: Recap Bulanan mini chart */}
        <Reveal className="md:col-span-2" delay={0.22}>
          <GlassCard className="h-full p-6">
            <p className="text-xs font-medium text-[var(--text-muted)]">Recap Circle</p>
            <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)]">
              Makin sering ketemu
            </h3>
            <div className="mt-5 flex h-24 items-end justify-between gap-2">
              {RECAP_BARS.map((bar) => (
                <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                  <div
                    className="w-full rounded-t-lg border border-[#111420]/30"
                    style={{
                      height: `${bar.value}%`,
                      background:
                        bar.value > 80
                          ? 'linear-gradient(180deg, var(--accent-lime), var(--accent-b))'
                          : 'var(--surface-subtle)',
                    }}
                  />
                  <span className="text-[11px] text-[var(--text-muted)]">{bar.label}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}
