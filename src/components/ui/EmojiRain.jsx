import { useMemo } from 'react';
import { EASTER_EGG_EMOJIS } from '../../data/content';

export default function EmojiRain({ burstKey }) {
  const drops = useMemo(() => {
    if (!burstKey) return [];
    return Array.from({ length: 24 }, (_, idx) => {
      const left = ((idx * 17) % 94) + 3;
      const drift = ((idx % 5) - 2) * 32;
      const rotate = ((idx % 2 === 0 ? 1 : -1) * (120 + (idx % 4) * 60));
      const duration = 2.1 + (idx % 5) * 0.28;
      const delay = (idx % 8) * 0.08;
      const size = 22 + (idx % 4) * 6;
      return {
        id: `${burstKey}-${idx}`,
        emoji: EASTER_EGG_EMOJIS[idx % EASTER_EGG_EMOJIS.length],
        left,
        drift,
        rotate,
        duration,
        delay,
        size,
      };
    });
  }, [burstKey]);

  if (!burstKey || drops.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {drops.map((drop) => (
        <span
          key={drop.id}
          className="emoji-drop fixed top-0 select-none"
          style={{
            left: `${drop.left}%`,
            fontSize: `${drop.size}px`,
            '--ex': `${drop.drift}px`,
            '--er': `${drop.rotate}deg`,
            '--ed': `${drop.duration}s`,
            '--edelay': `${drop.delay}s`,
          }}
        >
          {drop.emoji}
        </span>
      ))}
    </div>
  );
}
