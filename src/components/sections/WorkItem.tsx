import { TransitionLink } from '@/animations/TransitionLink';
import { ArrowRight, ArrowUpRight } from '@/components/icons/arrows';
import { BrowserFrame, PhoneFrame } from '@/components/media/BrowserFrame';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { Chip } from '@/components/ui/Chip';
import type { Project } from '@/content/types';
import { cn } from '@/lib/cn';

/** One project in Selected work (DESIGN.md §3.2.3). */
export function WorkItem({
  project,
  position,
  total,
  eager,
}: {
  project: Project;
  position: number;
  total: number;
  eager?: boolean;
}) {
  const p = project;
  const counters = Array.from({ length: total }, (_, i) => String(i + 1).padStart(2, '0'));
  const href = `/work/${p.slug}`;
  const linkName = `${p.title}, view case study`;
  const btn =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-150';

  return (
    <li>
      <article
        data-work-item={p.slug}
        data-bg={p.palette.bg}
        data-fg={p.palette.fg}
        data-muted={p.palette.muted}
        data-accent={p.palette.accentText}
        aria-labelledby={`work-${p.slug}-title`}
        className='grid-site lg:min-h-svh lg:items-center'
      >
        {/* Text column */}
        <div
          data-anim='work-text'
          className='order-2 col-span-full mt-8 lg:sticky lg:top-[120px] lg:order-1 lg:col-span-4 lg:mt-0 lg:self-center'
        >
          <div className='flex items-end gap-4'>
            <span aria-hidden='true' className='t-h1 mask hidden h-[1em] leading-none lg:block'>
              <span data-anim='work-counter' className='block' style={{ transform: `translateY(-${(position * 100) / total}%)` }}>
                {counters.map(n => (
                  <span key={n} className='block h-[1em] leading-none' style={{ WebkitTextStroke: '1px currentColor', WebkitTextFillColor: 'transparent' }}>
                    {n}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <p data-anim='work-fade' className='t-mono-s w-muted mt-0 lg:mt-6'>
            <span className='w-accent'>{p.index}</span>
            <span className='mx-2'>·</span>
            {[p.type, p.category, p.year].filter(Boolean).join(' · ')}
          </p>
          <h3 id={`work-${p.slug}-title`} className='t-display mt-4 lg:text-[4.2vw] xl:text-[min(4.2vw,5rem)]' data-anim='work-title'>
            <TransitionLink href={href} label={p.title} className='block'>
              {p.title}
              <span className='sr-only'>, view case study</span>
            </TransitionLink>
          </h3>
          <p data-anim='work-fade' className='t-body-l w-muted mt-5 max-w-[40ch]'>
            {p.summary}
          </p>
          <ul data-anim='work-fade' className='mt-6 flex flex-wrap gap-2' aria-label='Techniques'>
            {p.highlights.slice(0, 3).map(h => (
              <li key={h.tag}>
                <Chip className='w-border'>{h.tag}</Chip>
              </li>
            ))}
          </ul>
          <div data-anim='work-fade' className='mt-8 grid grid-cols-2 gap-3 lg:flex lg:flex-wrap lg:items-center lg:gap-x-6 lg:gap-y-3'>
            <TransitionLink
              href={href}
              label={p.title}
              className={cn(
                btn,
                'col-span-2 h-[52px] bg-[var(--w-accent)] px-6 text-[var(--w-bg)] lg:h-11 lg:px-5 lg:text-[15px]',
              )}
            >
              View case study <ArrowRight />
              <span className='sr-only'>: {p.title}</span>
            </TransitionLink>
            {(
              [
                ['Live site', p.links.live],
                ['Source', p.links.source],
              ] as const
            ).map(([label, url]) => (
              <a
                key={label}
                href={url}
                target='_blank'
                rel='noopener noreferrer'
                className={cn(btn, 'w-border h-11 border px-4 text-[15px] lg:border-0 lg:px-0')}
              >
                <span className='link-u'>{label}</span> <ArrowUpRight />
                <span className='sr-only'>
                  {' '}
                  of {p.title} (opens in a new tab)
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Media column */}
        <div className='order-1 col-span-full lg:order-2 lg:col-span-8 lg:col-start-5'>
          <div className='relative lg:pr-10 lg:pb-16'>
            <TransitionLink
              href={href}
              label={p.title}
              aria-label={linkName}
              data-cursor='view'
              data-cursor-label='View'
              className='group block rounded-[16px]'
            >
              <BrowserFrame url={p.host}>
                <div data-anim='parallax' className='absolute inset-0'>
                  <div className='size-full transition-transform duration-[600ms] ease-out-expo group-hover:scale-[1.03] group-focus-visible:scale-[1.03]'>
                    <ProjectMedia
                      image={p.media.desktop}
                      sizes='(min-width:1024px) 58vw, calc(100vw - 40px)'
                      eager={eager}
                    />
                  </div>
                </div>
              </BrowserFrame>
            </TransitionLink>
            {p.media.mobile ? (
              <div
                data-anim='work-phone'
                aria-hidden='true'
                className='absolute right-0 bottom-0 hidden w-[200px] lg:block'
              >
                <div data-anim='work-phone-depth'>
                  <PhoneFrame className='phone-lift transition-transform duration-[600ms] ease-out-expo'>
                    <ProjectMedia image={p.media.mobile} sizes='200px' anim='phone-shot' />
                  </PhoneFrame>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </article>
    </li>
  );
}
