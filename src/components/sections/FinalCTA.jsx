import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import Sticker from '../ui/Sticker';

export default function FinalCTA({ onOpenModal }) {
  return (
    <Section className="pb-16 sm:pb-24">
      <Reveal>
        <div className="holo-frame neo-shadow">
          <div className="holo-frame-inner relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
            <Sticker
              variant="star"
              rotate={-12}
              className="hidden sm:inline-flex absolute left-8 top-8"
            />
            <Sticker
              variant="smiley"
              rotate={10}
              className="hidden sm:inline-flex absolute right-8 bottom-8"
            />

            <p className="text-sm font-medium text-[var(--text-muted)]">
              Siap berhenti wacana minggu ini?
            </p>
            <h2 className="mx-auto mt-3 max-w-[16ch] font-display text-balance text-[clamp(2.3rem,6vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] chrome-text pb-1">
              Bikin plan pertamamu malam ini.
            </h2>
            <p className="mx-auto mt-5 max-w-[48ch] text-base sm:text-lg text-[var(--text-secondary)]">
              Lempar satu tautan ke grup chat, biar Kumpul yang beresin voting tempat, jadwal kosong, sampai patungan.
            </p>

            <div className="mt-9 flex justify-center">
              <Button
                size="lg"
                variant="primary"
                magnetic
                neo
                icon={ArrowRight}
                onClick={() => onOpenModal('Gas Bikin Plan Pertama')}
              >
                Gas Coba Kumpul Gratis
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
