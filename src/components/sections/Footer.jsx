import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { BRAND, FOOTER_LINKS } from '../../data/content';
import ThemeToggle from '../ui/ThemeToggle';

export default function Footer({ isDark, onToggleTheme, onLogoClick }) {
  return (
    <footer className="relative z-10 border-t border-[var(--surface-hairline)] pb-12 pt-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onLogoClick}
              className="inline-flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)] cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="inline-block h-3.5 w-3.5 rounded-[4px] border border-[#111420] bg-[var(--accent-lime)] shadow-[2px_2px_0_0_#111420]"
              />
              {BRAND.name}
            </button>
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              {BRAND.tagline} Biar nongkrong bareng circle nggak berhenti di wacana grup chat.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={`mailto:${BRAND.email}`}
                aria-label="Email Kumpul"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-a)]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="#top"
                aria-label="Instagram Kumpul"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-a)]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#top"
                aria-label="Komunitas Kumpul"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-a)]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-items-end">
            {FOOTER_LINKS.map((group) => (
              <div key={group.heading}>
                <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                  {group.heading}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--surface-hairline)] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text-muted)]">
            © {BRAND.year} {BRAND.name}. Dibuat biar circle tetap solid.
          </p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--text-muted)]">
              {isDark ? 'Mode gelap aktif' : 'Mode terang aktif'}
            </span>
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} compact />
          </div>
        </div>
      </div>
    </footer>
  );
}
