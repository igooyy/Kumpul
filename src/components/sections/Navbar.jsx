import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../../data/content';
import Button from '../ui/Button';
import ThemeToggle from '../ui/ThemeToggle';

export default function Navbar({ isDark, onToggleTheme, onLogoClick, onOpenModal }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-[1120px] pointer-events-auto">
        <div className="glass-pill flex h-14 sm:h-[62px] items-center justify-between gap-4 rounded-full px-4 sm:px-6">
          <button
            type="button"
            onClick={onLogoClick}
            title="Klik 5 kali untuk kejutan"
            className="inline-flex items-center gap-2 font-display text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-150 active:scale-95"
          >
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 rounded-[4px] border border-[#111420] bg-[var(--accent-lime)] shadow-[2px_2px_0_0_#111420]"
            />
            {BRAND.name}
          </button>

          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-6 lg:gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 after:bg-[var(--accent-a)] after:transition-[width] after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />

            <Button
              size="sm"
              variant="primary"
              icon={ArrowRight}
              onClick={() => onOpenModal('Coba Kumpul')}
              className="hidden sm:inline-flex"
            >
              Coba Kumpul
            </Button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] cursor-pointer"
            >
              <span className="relative flex h-4 w-5 flex-col justify-between">
                <motion.span
                  animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.2 }}
                  className="block h-[2px] w-full rounded-full bg-current origin-center"
                />
                <motion.span
                  animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                  transition={{ duration: prefersReduced ? 0 : 0.16 }}
                  className="block h-[2px] w-full rounded-full bg-current"
                />
                <motion.span
                  animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.2 }}
                  className="block h-[2px] w-full rounded-full bg-current origin-center"
                />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="glass-pill mt-2.5 rounded-[24px] p-4 md:hidden"
            >
              <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-4 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-2">
                  <Button
                    size="md"
                    variant="primary"
                    icon={ArrowRight}
                    neo
                    className="w-full"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenModal('Coba Kumpul');
                    }}
                  >
                    Gas Bikin Plan
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
