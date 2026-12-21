import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Calendar, Check, ChevronLeft, ChevronRight, MapPin, Receipt } from 'lucide-react';
import { PREVIEW_SCREENS } from '../../data/content';
import { cn } from '../../lib/format';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

function ScreenContent({ id }) {
  if (id === 'beranda') {
    return (
      <div className="space-y-3">
        <div className="rounded-2xl bg-[var(--surface-subtle)] p-3.5">
          <p className="text-[11px] text-[var(--text-muted)]">Sabtu, 20 Des · 19.00</p>
          <p className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
            Makan & Kopi Blok M
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent-a)]" aria-hidden="true" />
            Filosofi Kopi Melawai
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-[var(--glass-border)] p-3">
            <p className="text-[11px] text-[var(--text-muted)]">Hadir</p>
            <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-[var(--text-primary)]">
              6/7
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--glass-border)] p-3">
            <p className="text-[11px] text-[var(--text-muted)]">Est. patungan</p>
            <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-[var(--text-primary)]">
              52rb
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#111420] px-4 py-3 text-xs font-semibold text-[#b8ff4a] flex items-center justify-between">
          <span>Status plan</span>
          <span className="inline-flex items-center gap-1">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Terkunci
          </span>
        </div>
      </div>
    );
  }

  if (id === 'voting') {
    return (
      <div className="space-y-2.5">
        {[
          { name: 'Ramen Seirock-Ya', votes: '5 suara', pct: 62, win: true },
          { name: 'Sate Taichan Senayan', votes: '2 suara', pct: 25, win: false },
          { name: 'Warkop 24 Jam', votes: '1 suara', pct: 13, win: false },
        ].map((item) => (
          <div
            key={item.name}
            className={cn(
              'rounded-2xl border p-3',
              item.win
                ? 'border-[var(--accent-a)] bg-[var(--accent-glow)]'
                : 'border-[var(--glass-border)] bg-[var(--surface-subtle)]'
            )}
          >
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
              <span>{item.name}</span>
              <span className="tabular-nums">{item.pct}%</span>
            </div>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{item.votes}</p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[var(--bg-canvas)]/70 overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${item.pct}%`,
                  background: item.win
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

  if (id === 'jadwal') {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Calendar className="h-4 w-4 text-[var(--accent-b)]" aria-hidden="true" />
          Slot paling cocok minggu ini
        </div>
        {[
          { time: 'Sabtu · 19.00', count: '7/7 kosong', best: true },
          { time: 'Jumat · 20.00', count: '5/7 kosong', best: false },
          { time: 'Minggu · 15.00', count: '4/7 kosong', best: false },
        ].map((slot) => (
          <div
            key={slot.time}
            className={cn(
              'flex items-center justify-between rounded-2xl border px-3.5 py-3 text-sm',
              slot.best
                ? 'border-[#111420] bg-[var(--accent-lime)] text-[#111420] font-bold'
                : 'border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)]'
            )}
          >
            <span>{slot.time}</span>
            <span className="text-xs tabular-nums">{slot.count}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
          <Receipt className="h-4 w-4 text-[var(--accent-c)]" aria-hidden="true" />
          Struk Meja #12
        </span>
        <span className="font-display text-sm font-extrabold tabular-nums text-[var(--text-primary)]">
          Rp 312.000
        </span>
      </div>
      {[
        { name: 'Raka', pay: 'Rp 78.000', status: 'Lunas' },
        { name: 'Nadia', pay: 'Rp 78.000', status: 'Lunas' },
        { name: 'Cici', pay: 'Rp 78.000', status: 'Lunas' },
        { name: 'Dion', pay: 'Rp 78.000', status: 'Menunggu' },
      ].map((row) => (
        <div
          key={row.name}
          className="flex items-center justify-between rounded-xl bg-[var(--surface-subtle)] px-3.5 py-2.5 text-xs"
        >
          <span className="font-semibold text-[var(--text-primary)]">{row.name}</span>
          <span className="tabular-nums text-[var(--text-secondary)]">{row.pay}</span>
          <span
            className={cn(
              'font-semibold',
              row.status === 'Lunas'
                ? 'text-emerald-600 dark:text-[#b8ff4a]'
                : 'text-amber-600 dark:text-amber-300'
            )}
          >
            {row.status}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function AppPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const startXRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const current = PREVIEW_SCREENS[activeIndex];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + PREVIEW_SCREENS.length) % PREVIEW_SCREENS.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % PREVIEW_SCREENS.length);

  const handlePointerDown = (event) => {
    startXRef.current = event.clientX;
  };

  const handlePointerUp = (event) => {
    if (startXRef.current === null) return;
    const diff = event.clientX - startXRef.current;
    if (Math.abs(diff) > 45) {
      if (diff < 0) goNext();
      else goPrev();
    }
    startXRef.current = null;
  };

  return (
    <Section id="preview">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Preview aplikasi · Bisa diklik atau di-swipe
          </p>
          <h2 className="mt-2 font-display text-balance text-[clamp(2rem,4.5vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]">
            Intip tampilannya langsung di genggaman.
          </h2>
          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--text-secondary)]">
            Semua alur dari bikin plan sampai tandain lunas dirancang ringan dan jelas, biar teman yang paling sibuk pun nggak bingung.
          </p>

          <div
            role="tablist"
            aria-label="Pilih layar preview aplikasi"
            className="mt-8 grid grid-cols-2 gap-2.5 sm:max-w-[420px]"
          >
            {PREVIEW_SCREENS.map((screen, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'flex min-h-[46px] items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-semibold transition-colors cursor-pointer',
                    selected
                      ? 'border-[#111420] bg-[var(--accent-lime)] text-[#111420] shadow-[3px_3px_0_0_#111420]'
                      : 'border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] hover:border-[var(--accent-a)]'
                  )}
                >
                  <span>{screen.label}</span>
                  <span className="text-xs opacity-65 tabular-nums">0{idx + 1}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Layar sebelumnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] cursor-pointer hover:border-[var(--accent-a)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Layar berikutnya"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] cursor-pointer hover:border-[var(--accent-a)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <span className="ml-2 text-xs text-[var(--text-muted)]">
              Geser layar HP ke kiri atau kanan
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-6 flex justify-center">
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            className="w-full max-w-[340px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <div className="holo-frame neo-shadow">
              <div className="holo-frame-inner p-5 min-h-[430px] flex flex-col">
                <div className="mx-auto mb-5 h-1.5 w-20 rounded-full bg-[var(--surface-hairline)]" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={prefersReduced ? false : { opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -24 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="flex-1 flex flex-col"
                  >
                    <p className="text-xs font-medium text-[var(--text-muted)]">{current.label}</p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold text-[var(--text-primary)]">
                      {current.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{current.subtitle}</p>

                    <div className="mt-5 flex-1">
                      <ScreenContent id={current.id} />
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-6 flex items-center justify-center gap-2">
                  {PREVIEW_SCREENS.map((screen, idx) => (
                    <button
                      key={screen.id}
                      type="button"
                      aria-label={`Tampilkan ${screen.label}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'h-2 rounded-full transition-all cursor-pointer',
                        idx === activeIndex
                          ? 'w-7 bg-[var(--accent-lime)] border border-[#111420]'
                          : 'w-2 bg-[var(--surface-hairline)]'
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
