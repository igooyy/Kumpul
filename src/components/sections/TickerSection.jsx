import { TICKER_ITEMS } from '../../data/content';
import Marquee from '../ui/Marquee';

export default function TickerSection() {
  return (
    <div
      aria-label="Tagline berjalan"
      className="relative z-10 py-4 overflow-hidden"
    >
      <div className="-rotate-1 scale-[1.02] border-y-2 border-[#111420] dark:border-[#070b16] bg-[var(--ticker-bg)] py-3.5 text-[var(--ticker-text)]">
        <Marquee duration={26}>
          {TICKER_ITEMS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-4 font-display text-lg sm:text-xl font-extrabold tracking-tight uppercase whitespace-nowrap"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="opacity-60">
                •
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
