import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Label at cols 1–3, content from col 5 (DESIGN.md §3.3.2–3). */
export function CaseSection({
  label,
  children,
  wide,
  className,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
  className?: string;
}) {
  const id = `case-${label.toLowerCase().replace(/[^a-z]+/g, '-')}`;
  return (
    <section aria-labelledby={id} className={cn('grid-site', className)}>
      <h2 id={id} data-anim='cs-label' className='t-mono col-span-full text-mute lg:col-span-3'>
        {label}
      </h2>
      <div className={cn('col-span-full mt-4 lg:col-start-5 lg:mt-0', wide ? 'lg:col-span-7' : 'lg:col-span-6')}>
        {children}
      </div>
    </section>
  );
}
