import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDownRight, ArrowRight, Check, Dices, MapPin, Users } from 'lucide-react';
import { HANGOUT_SPOTS, HERO_COPY } from '../../data/content';
import { useMediaCapability } from '../../hooks/useMediaCapability';
import Button from '../ui/Button';
import ConfettiBurst from '../ui/ConfettiBurst';
import GlassCard from '../ui/GlassCard';
import Sticker from '../ui/Sticker';

export default function Hero({ activeSpot, onSelectSpot, onOpenModal }) {
  const heroRef = useRef(null);
  const timerRef = useRef(null);
  const [spinning, setSpinning] = useState(false);
  const [previewIdx, setPreviewIdx] = useState(0);
  const [confettiKey, setConfettiKey] = useState(0);

  const { isMobile, isFinePointer } = useMediaCapability();
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxOn = !isMobile && !prefersReduced;
  const phoneY = useTransform(scrollYProgress, [0, 1], parallaxOn ? [0, -56] : [0, 0]);
  const stickerLeftY = useTransform(scrollYProgress, [0, 1], parallaxOn ? [0, -86] : [0, 0]);
  const stickerRightY = useTransform(scrollYProgress, [0, 1], parallaxOn ? [0, -40] : [0, 0]);

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const smoothSpotX = useSpring(spotX, { stiffness: 140, damping: 24 });
  const smoothSpotY = useSpring(spotY, { stiffness: 140, damping: 24 });

  const handleHeroPointerMove = (event) => {
    if (!isFinePointer || prefersReduced || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    spotX.set(event.clientX - rect.left);
    spotY.set(event.clientY - rect.top);
  };

  const spinSpot = useCallback(() => {
    if (spinning) return;
    setSpinning(true);

    const targetIndex = (() => {
      let next = Math.floor(Math.random() * HANGOUT_SPOTS.length);
      if (activeSpot && HANGOUT_SPOTS[next].id === activeSpot.id) {
        next = (next + 1) % HANGOUT_SPOTS.length;
      }
      return next;
    })();

    if (prefersReduced) {
      setPreviewIdx(targetIndex);
      onSelectSpot(HANGOUT_SPOTS[targetIndex]);
      setSpinning(false);
      return;
    }

    let step = 0;
    const totalSteps = 14 + targetIndex;

    const tick = () => {
      step += 1;
      setPreviewIdx((prev) => (prev + 1) % HANGOUT_SPOTS.length);
      if (step < totalSteps) {
        const slowdown = step > totalSteps - 6 ? (step - (totalSteps - 6)) * 42 : 0;
        timerRef.current = window.setTimeout(tick, 62 + slowdown);
      } else {
        setPreviewIdx(targetIndex);
        onSelectSpot(HANGOUT_SPOTS[targetIndex]);
        setSpinning(false);
        setConfettiKey((k) => k + 1);
      }
    };

    timerRef.current = window.setTimeout(tick, 60);
  }, [spinning, activeSpot, onSelectSpot, prefersReduced]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const displayedSpot = spinning
    ? HANGOUT_SPOTS[previewIdx]
    : activeSpot || HANGOUT_SPOTS[0];

  const greetingText = activeSpot
    ? activeSpot.greeting
    : HERO_COPY.defaultGreeting;

  return (
    <section
      id="top"
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      className="relative overflow-x-clip pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Desktop cursor-following spotlight (transform only) */}
      {isFinePointer && !prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothSpotX,
            y: smoothSpotY,
            translateX: '-50%',
            translateY: '-50%',
            background:
              'radial-gradient(circle, var(--accent-glow) 0%, rgba(124,92,255,0) 68%)',
            willChange: 'transform',
          }}
          className="pointer-events-none absolute left-0 top-0 z-0 h-[520px] w-[520px] rounded-full opacity-80"
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Headline, copy, CTAs, Spin the Spot */}
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-3">
              <Sticker variant="stamp" label="NEW" rotate={-7} />
              <span className="text-sm font-medium text-[var(--text-secondary)]">
                {HERO_COPY.badge} · Atur nongkrong tanpa ribet
              </span>
            </div>

            <h1 className="font-display text-balance text-[clamp(2.55rem,6.4vw,5.15rem)] font-extrabold leading-[0.98] tracking-[-0.035em]">
              {HERO_COPY.headlineWords.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={prefersReduced ? false : { opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={
                    index >= 2
                      ? 'chrome-text mr-[0.22em] inline-block pb-[0.06em]'
                      : 'text-[var(--text-primary)] mr-[0.22em] inline-block pb-[0.06em]'
                  }
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-[54ch] text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]"
            >
              {HERO_COPY.subheadline}
            </motion.p>

            {/* Primary + Secondary CTAs */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Button
                size="lg"
                variant="primary"
                magnetic
                neo
                icon={ArrowRight}
                onClick={() => onOpenModal('Gas Bikin Plan')}
              >
                {HERO_COPY.primaryCta}
              </Button>
              <Button
                size="lg"
                variant="secondary"
                as="a"
                href="#cara-kerja"
                icon={ArrowDownRight}
              >
                {HERO_COPY.secondaryCta}
              </Button>
            </motion.div>

            {/* Interactive Spin the Spot Roulette */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 max-w-[560px]"
            >
              <GlassCard className="relative overflow-visible p-4 sm:p-5">
                <ConfettiBurst burstKey={confettiKey} />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-[var(--text-muted)]">
                      Spin the Spot · Bingung pilih tempat?
                    </p>
                    <div
                      aria-live="polite"
                      className="mt-1.5 flex items-center gap-2.5 overflow-hidden"
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={displayedSpot.id}
                          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                          transition={{ duration: spinning ? 0.08 : 0.28 }}
                          className="flex items-center gap-2.5 min-w-0"
                        >
                          <span
                            aria-hidden="true"
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-xl"
                          >
                            {displayedSpot.emoji}
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-lg font-bold leading-tight text-[var(--text-primary)] truncate">
                              {displayedSpot.name}
                            </p>
                            <p className="text-xs text-[var(--text-secondary)] truncate">
                              {displayedSpot.vibe}
                            </p>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <Button
                    variant="holo"
                    size="sm"
                    neo
                    onClick={spinSpot}
                    disabled={spinning}
                    aria-label="Putar roulette untuk memilih tempat nongkrong secara acak"
                    className="w-full sm:w-auto"
                  >
                    <Dices
                      aria-hidden="true"
                      className={spinning ? 'h-4 w-4 animate-spin' : 'h-4 w-4'}
                    />
                    {spinning ? 'Muter...' : 'Putar!'}
                  </Button>
                </div>

                <p className="mt-3.5 border-t border-[var(--surface-hairline)] pt-3 text-sm font-medium text-[var(--text-primary)]">
                  {greetingText}
                </p>
              </GlassCard>
            </motion.div>
          </div>

          {/* Right column: Floating Parallax Phone Mockup & Stickers */}
          <div className="relative lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              style={{ y: stickerLeftY }}
              className="pointer-events-none absolute -left-1 top-6 z-20 hidden sm:block lg:-left-6"
            >
              <Sticker variant="star" rotate={-14} />
            </motion.div>

            <motion.div
              style={{ y: stickerRightY }}
              className="pointer-events-none absolute -right-1 bottom-10 z-20 hidden sm:block lg:-right-5"
            >
              <Sticker variant="smiley" rotate={12} />
            </motion.div>

            <motion.div
              style={{ y: stickerRightY }}
              className="pointer-events-none absolute right-6 -top-5 z-20"
            >
              <Sticker variant="sparkle" rotate={8} />
            </motion.div>

            <motion.div
              style={{ y: phoneY, willChange: parallaxOn ? 'transform' : 'auto' }}
              initial={prefersReduced ? false : { opacity: 0, y: 28, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 1.5 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[330px] sm:max-w-[356px]"
            >
              <div className="holo-frame neo-shadow">
                <div className="holo-frame-inner p-4 sm:p-5">
                  {/* Mock phone notch */}
                  <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-[var(--surface-hairline)]" />

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        Plan Aktif · Circle Kuliah
                      </p>
                      <h2 className="mt-0.5 font-display text-xl font-bold text-[var(--text-primary)]">
                        {displayedSpot.name}
                      </h2>
                    </div>
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-2xl"
                    >
                      {displayedSpot.emoji}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex items-center justify-between rounded-2xl bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm">
                      <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
                        <MapPin className="h-4 w-4 text-[var(--accent-a)]" aria-hidden="true" />
                        Lokasi fix
                      </span>
                      <span className="font-semibold text-[var(--text-primary)]">
                        Sabtu, 19.00
                      </span>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm">
                      <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
                        <Users className="h-4 w-4 text-[var(--accent-b)]" aria-hidden="true" />
                        Konfirmasi
                      </span>
                      <span className="font-semibold tabular-nums text-[var(--text-primary)]">
                        6 / 7 Gas
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[var(--surface-hairline)] p-3.5">
                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                      <span>Voting Teratas</span>
                      <span className="tabular-nums font-semibold text-[var(--text-primary)]">
                        86% setuju
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: '86%',
                          background:
                            'linear-gradient(90deg, var(--accent-lime), var(--accent-b), var(--accent-c))',
                        }}
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex -space-x-2">
                        {['RA', 'NA', 'BI', 'CI'].map((init, i) => (
                          <span
                            key={init}
                            className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--bg-canvas-elevated)] text-[10px] font-bold text-[#111420]"
                            style={{
                              backgroundColor: ['#b8ff4a', '#38e8ff', '#ff6bd6', '#c4b5fd'][i],
                            }}
                          >
                            {init}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)]">
                        <Check className="h-3.5 w-3.5 text-[var(--accent-lime)]" aria-hidden="true" />
                        Kunci Plan
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#111420] px-4 py-3 text-[#faf8f2] dark:bg-[#b8ff4a] dark:text-[#070b16]">
                    <span className="text-xs font-medium opacity-80">Estimasi patungan</span>
                    <span className="font-display text-lg font-extrabold tabular-nums">
                      Rp 48.000
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
