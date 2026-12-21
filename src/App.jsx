import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/sections/Navbar';
import Hero from './components/sections/Hero';
import TickerSection from './components/sections/TickerSection';
import PlanModal from './components/sections/PlanModal';
import CustomCursor from './components/ui/CustomCursor';
import EmojiRain from './components/ui/EmojiRain';

const FeaturesBento = lazy(() => import('./components/sections/FeaturesBento'));
const HowItWorks = lazy(() => import('./components/sections/HowItWorks'));
const AppPreview = lazy(() => import('./components/sections/AppPreview'));
const Stats = lazy(() => import('./components/sections/Stats'));
const Testimonials = lazy(() => import('./components/sections/Testimonials'));
const Pricing = lazy(() => import('./components/sections/Pricing'));
const FAQ = lazy(() => import('./components/sections/FAQ'));
const FinalCTA = lazy(() => import('./components/sections/FinalCTA'));
const Footer = lazy(() => import('./components/sections/Footer'));

function SectionFallback() {
  return <div aria-hidden="true" className="min-h-[240px] w-full" />;
}

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const [activeSpot, setActiveSpot] = useState(null);
  const [modalState, setModalState] = useState({ open: false, title: 'Gas Bikin Plan' });
  const [emojiBurstKey, setEmojiBurstKey] = useState(0);
  const logoClicksRef = useRef([]);

  // Sync dynamic accent CSS variables when Spin the Spot selects a new hangout spot
  useEffect(() => {
    const root = document.documentElement;
    if (!activeSpot) {
      root.style.removeProperty('--accent-a');
      root.style.removeProperty('--accent-b');
      root.style.removeProperty('--accent-c');
      return;
    }

    root.style.setProperty('--accent-a', isDark ? activeSpot.darkAccentA : activeSpot.accentA);
    root.style.setProperty('--accent-b', isDark ? activeSpot.darkAccentB : activeSpot.accentB);
    root.style.setProperty('--accent-c', isDark ? activeSpot.darkAccentC : activeSpot.accentC);
  }, [activeSpot, isDark]);

  const handleOpenModal = useCallback((title) => {
    setModalState({ open: true, title: title || 'Gas Bikin Plan' });
  }, []);

  const handleCloseModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, open: false }));
  }, []);

  // Easter egg: clicking logo 5 times within 2.5s triggers emoji rain
  const handleLogoClick = useCallback(() => {
    const now = Date.now();
    const recent = logoClicksRef.current.filter((ts) => now - ts < 2500);
    recent.push(now);
    logoClicksRef.current = recent;

    if (recent.length >= 5) {
      logoClicksRef.current = [];
      setEmojiBurstKey((prev) => prev + 1);
      window.setTimeout(() => {
        setEmojiBurstKey(0);
      }, 3600);
    } else if (recent.length === 1) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        {/* Background aurora mesh */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div
            className="aurora-blob aurora-drift-a -left-24 -top-24 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px]"
            style={{ backgroundColor: 'var(--accent-a)' }}
          />
          <div
            className="aurora-blob aurora-drift-b right-[-10%] top-[18%] h-[360px] w-[360px] sm:h-[520px] sm:w-[520px]"
            style={{ backgroundColor: 'var(--accent-b)' }}
          />
          <div
            className="aurora-blob aurora-extra aurora-drift-a left-[28%] bottom-[-12%] h-[440px] w-[440px]"
            style={{ backgroundColor: 'var(--accent-c)' }}
          />
        </div>

        {/* Subtle grain overlay */}
        <div aria-hidden="true" className="grain-overlay" />

        {/* Desktop-only custom cursor */}
        <CustomCursor />

        {/* Easter egg emoji rain */}
        <EmojiRain burstKey={emojiBurstKey} />

        <Navbar
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onLogoClick={handleLogoClick}
          onOpenModal={handleOpenModal}
        />

        <main className="relative z-10">
          <Hero
            activeSpot={activeSpot}
            onSelectSpot={setActiveSpot}
            onOpenModal={handleOpenModal}
          />

          <TickerSection />

          <Suspense fallback={<SectionFallback />}>
            <FeaturesBento />
            <HowItWorks />
            <AppPreview />
            <Stats />
            <Testimonials />
            <Pricing onOpenModal={handleOpenModal} />
            <FAQ />
            <FinalCTA onOpenModal={handleOpenModal} />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <Footer
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onLogoClick={handleLogoClick}
          />
        </Suspense>

        <PlanModal
          open={modalState.open}
          initialTitle={modalState.title}
          onClose={handleCloseModal}
        />
      </div>
    </MotionConfig>
  );
}
