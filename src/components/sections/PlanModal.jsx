import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import Button from '../ui/Button';

export default function PlanModal({ open, initialTitle, onClose }) {
  const [circleName, setCircleName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    setError('');
    setSubmitted(false);

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedCircle = circleName.trim();
    const trimmedEmail = email.trim();

    if (trimmedCircle.length < 2) {
      setError('Nama circle minimal 2 huruf ya.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Masukkan alamat email yang valid.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#070b16]/65"
          />

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="glass-pill neo-shadow relative z-10 w-full max-w-[440px] rounded-[28px] p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  Akses awal · Kumpul 2.0
                </p>
                <h2
                  id="plan-modal-title"
                  className="mt-1 font-display text-2xl font-extrabold text-[var(--text-primary)]"
                >
                  {initialTitle || 'Gas Bikin Plan'}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--surface-subtle)] text-[var(--text-primary)] cursor-pointer hover:border-[var(--accent-a)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[var(--surface-hairline)] bg-[var(--surface-subtle)] p-5 text-center">
                <CheckCircle2
                  aria-hidden="true"
                  className="mx-auto h-10 w-10 text-[var(--accent-lime)]"
                />
                <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
                  Undangan masuk antrean!
                </h3>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  Tautan awal buat circle <strong className="text-[var(--text-primary)]">{circleName}</strong> siap dikirim ke{' '}
                  <strong className="text-[var(--text-primary)]">{email}</strong>. Saatnya bebas wacana.
                </p>
                <Button variant="primary" size="md" onClick={onClose} className="mt-5 w-full">
                  Siap, Tutup
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <div>
                  <label
                    htmlFor="circle-name"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Nama circle kamu
                  </label>
                  <input
                    id="circle-name"
                    type="text"
                    value={circleName}
                    onChange={(e) => setCircleName(e.target.value)}
                    placeholder="Contoh: Tim Kopi Jumat"
                    className="mt-1.5 w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-a)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="circle-email"
                    className="block text-sm font-medium text-[var(--text-primary)]"
                  >
                    Email aktif
                  </label>
                  <input
                    id="circle-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kamu@email.com"
                    className="mt-1.5 w-full rounded-2xl border border-[var(--glass-border)] bg-[var(--surface-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-a)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-rose-500">
                    {error}
                  </p>
                )}

                <Button type="submit" variant="primary" neo className="w-full">
                  Ambil Tautan Plan Gratis
                </Button>
                <p className="text-center text-xs text-[var(--text-muted)]">
                  Tanpa kartu kredit. Bisa langsung dibagikan ke grup chat.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
