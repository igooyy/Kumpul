import { TESTIMONIALS_ROW_1, TESTIMONIALS_ROW_2 } from '../../data/content';
import Marquee from '../ui/Marquee';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';

function TestimonialCard({ item }) {
  return (
    <article className="glass-surface w-[300px] sm:w-[350px] shrink-0 rounded-[26px] p-6">
      <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]">
        “{item.quote}”
      </p>
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--surface-hairline)] pt-4">
        <div>
          <p className="font-display text-sm font-bold text-[var(--text-primary)]">
            {item.name}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            {item.role} · {item.handle}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  return (
    <Section id="testimoni" containerClassName="max-w-none px-0 sm:px-0 lg:px-0">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-[620px]">
          <p className="text-sm font-medium text-[var(--text-muted)]">
            Cerita circle · Sudah beneran kejadian
          </p>
          <h2 className="mt-2 font-display text-balance text-[clamp(2rem,4.5vw,3.35rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)]">
            Mereka yang grup chat-nya akhirnya punya ending.
          </h2>
        </Reveal>
      </div>

      <div className="mt-12 space-y-5">
        <Marquee direction="left" duration={36}>
          {TESTIMONIALS_ROW_1.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </Marquee>
        <Marquee direction="right" duration={40}>
          {TESTIMONIALS_ROW_2.map((item) => (
            <TestimonialCard key={item.name} item={item} />
          ))}
        </Marquee>
      </div>
    </Section>
  );
}
