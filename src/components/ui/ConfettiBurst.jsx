import { useMemo } from 'react';

const COLORS = ['#b8ff4a', '#38e8ff', '#ff6bd6', '#9f86ff', '#facc15', '#ffffff'];

export default function ConfettiBurst({ burstKey }) {
  const pieces = useMemo(() => {
    if (!burstKey) return [];
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 18 + (i % 2) * 0.14;
      const distance = 68 + (i % 4) * 28;
      return {
        id: `${burstKey}-${i}`,
        cx: `${Math.cos(angle) * distance}px`,
        cy: `${Math.sin(angle) * distance - 24}px`,
        cr: `${(i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 90)}deg`,
        color: COLORS[i % COLORS.length],
        round: i % 3 === 0,
      };
    });
  }, [burstKey]);

  if (!burstKey || pieces.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece absolute h-2.5 w-2.5"
          style={{
            backgroundColor: p.color,
            borderRadius: p.round ? '9999px' : '2px',
            border: '1px solid #111420',
            '--cx': p.cx,
            '--cy': p.cy,
            '--cr': p.cr,
          }}
        />
      ))}
    </div>
  );
}
