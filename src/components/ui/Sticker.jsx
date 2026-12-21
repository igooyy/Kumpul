import { cn } from '../../lib/format';

export default function Sticker({
  variant = 'stamp',
  label = 'NEW',
  rotate = -8,
  className = '',
}) {
  if (variant === 'star') {
    return (
      <span
        aria-hidden="true"
        className={cn('inline-flex select-none pointer-events-none', className)}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
          <path
            d="M32 2L39.6 20.6L59.5 16.5L46.8 32L59.5 47.5L39.6 43.4L32 62L24.4 43.4L4.5 47.5L17.2 32L4.5 16.5L24.4 20.6L32 2Z"
            fill="#b8ff4a"
            stroke="#111420"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="5" fill="#111420" />
        </svg>
      </span>
    );
  }

  if (variant === 'smiley') {
    return (
      <span
        aria-hidden="true"
        className={cn('inline-flex select-none pointer-events-none', className)}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
          <circle
            cx="32"
            cy="32"
            r="28"
            fill="#ff6bd6"
            stroke="#111420"
            strokeWidth="3.5"
          />
          <circle cx="22" cy="25" r="3.5" fill="#111420" />
          <circle cx="42" cy="25" r="3.5" fill="#111420" />
          <path
            d="M19 37C22.5 44.5 41.5 44.5 45 37"
            stroke="#111420"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }

  if (variant === 'sparkle') {
    return (
      <span
        aria-hidden="true"
        className={cn('inline-flex select-none pointer-events-none', className)}
        style={{ transform: `rotate(${rotate}deg)` }}
      >
        <svg width="44" height="44" viewBox="0 0 48 48" fill="none">
          <path
            d="M24 2C25.5 14.5 33.5 22.5 46 24C33.5 25.5 25.5 33.5 24 46C22.5 33.5 14.5 25.5 2 24C14.5 22.5 22.5 14.5 24 2Z"
            fill="#38e8ff"
            stroke="#111420"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      style={{ transform: `rotate(${rotate}deg)` }}
      className={cn(
        'inline-flex select-none items-center justify-center rounded-full border-2 border-[#111420] bg-[#b8ff4a] px-3 py-1 font-display text-xs font-extrabold tracking-wide text-[#111420] shadow-[3px_3px_0_0_#111420] whitespace-nowrap',
        className
      )}
    >
      {label}
    </span>
  );
}
