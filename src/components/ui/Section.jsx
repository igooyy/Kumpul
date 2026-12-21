import { cn } from '../../lib/format';

export default function Section({ id, children, className = '', containerClassName = '' }) {
  return (
    <section
      id={id}
      className={cn('relative py-20 sm:py-28 lg:py-32 scroll-mt-24', className)}
    >
      <div className={cn('mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8', containerClassName)}>
        {children}
      </div>
    </section>
  );
}
