import type { ReactNode } from 'react';
import { Bracket } from '@/components/ui/Bracket';
import { cn } from '@/lib/cn';

/**
 * Browser frame (DESIGN.md §3.2.3). Colours follow currentColor (the surrounding --w-fg or the
 * project fg). The two lilac bracket strokes are hidden at rest and only shown by the
 * bracket-open reveal, which travels them out with the clip edges.
 */
export function BrowserFrame({
  url,
  children,
  className,
  bodyClassName,
  aspect = '16 / 10',
  showUrlOnMobile = false,
}: {
  url?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  aspect?: string | null;
  showUrlOnMobile?: boolean;
}) {
  return (
    <div className={cn('relative', className)}>
      <span
        data-anim='fb-open'
        aria-hidden='true'
        className='pointer-events-none absolute top-1/2 left-1/2 z-10 -mt-6 -ml-[26px] block h-12 opacity-0'
      >
        <Bracket side='open' className='h-full w-auto text-lilac' />
      </span>
      <span
        data-anim='fb-close'
        aria-hidden='true'
        className='pointer-events-none absolute top-1/2 left-1/2 z-10 -mt-6 ml-[2px] block h-12 opacity-0'
      >
        <Bracket side='close' className='h-full w-auto text-lilac' />
      </span>
      <div data-anim='frame' className='overflow-hidden rounded-[16px] border border-current/15'>
        <div aria-hidden='true' className='frame-chrome flex h-7 items-center gap-1.5 px-3 lg:h-9 lg:px-4'>
          <span className='size-2 rounded-full bg-current opacity-30' />
          <span className='size-2 rounded-full bg-current opacity-30' />
          <span className='size-2 rounded-full bg-current opacity-30' />
          {url ? (
            <span
              className={cn(
                't-mono-s ml-3 truncate opacity-70 normal-case',
                showUrlOnMobile ? 'block' : 'hidden lg:block',
              )}
            >
              {url}
            </span>
          ) : null}
        </div>
        <div
          className={cn('frame-body relative overflow-hidden', bodyClassName)}
          style={aspect ? { aspectRatio: aspect } : undefined}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** Phone frame (DESIGN.md §3.2.3): 9:19.5, radius 32px, 6px bezel in fg at 10%. */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('phone-bezel rounded-[32px] p-1.5', className)}>
      <div className='relative overflow-hidden rounded-[26px]' style={{ aspectRatio: '9 / 19.5' }}>
        {children}
      </div>
    </div>
  );
}
