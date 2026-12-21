import { cn } from '../../lib/format';

export default function Marquee({
  children,
  direction = 'left',
  duration = 28,
  className = '',
  trackClassName = '',
}) {
  const animationClass =
    direction === 'right' ? 'marquee-track-right' : 'marquee-track-left';

  return (
    <div
      className={cn('marquee-container relative w-full overflow-hidden', className)}
      style={{ '--marquee-duration': `${duration}s` }}
    >
      <div className={cn('flex w-max', animationClass, trackClassName)}>
        <div className="flex shrink-0 items-center gap-4 pr-4">{children}</div>
        <div className="flex shrink-0 items-center gap-4 pr-4" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
