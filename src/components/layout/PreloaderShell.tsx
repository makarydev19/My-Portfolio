import { Bracket } from '@/components/ui/Bracket';

/**
 * Static preloader markup (DESIGN.md §5.1). Hidden by default; shown only while
 * html.has-preloader is set by the head script. Animated by <Preloader>. Decorative.
 */
export function PreloaderShell() {
  return (
    <div
      id='preloader'
      aria-hidden='true'
      className='preloader fixed inset-x-0 top-0 z-[110] items-center justify-center bg-ink'
      style={{ height: '100lvh' }}
    >
      <div className='relative flex h-12 items-center justify-center lg:h-16'>
        <span data-pre='open' className='absolute right-1/2 block h-full'>
          <Bracket side='open' className='h-full w-auto text-lilac' />
        </span>
        <span className='mask t-mono relative text-bone' style={{ fontSize: '0.875rem', letterSpacing: '0.3em' }}>
          <span data-pre='word' className='block' style={{ transform: 'translateY(100%)' }}>
            {'MAKEND'.split('').map((c, i) => (
              <span key={i} data-pre='char' className='inline-block'>
                {c}
              </span>
            ))}
          </span>
        </span>
        <span data-pre='close' className='absolute left-1/2 block h-full'>
          <Bracket side='close' className='h-full w-auto text-lilac' />
        </span>
      </div>
    </div>
  );
}
