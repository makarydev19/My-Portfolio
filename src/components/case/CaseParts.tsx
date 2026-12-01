import { TransitionLink } from '@/animations/TransitionLink';
import { ArrowRight, ArrowUpRight } from '@/components/icons/arrows';
import { PhoneFrame } from '@/components/media/BrowserFrame';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { Button } from '@/components/ui/Button';
import type { Project } from '@/content/types';
import { cn } from '@/lib/cn';
import { contrast } from '@/lib/text';

/** On mobile (DESIGN.md §3.3.5). */
export function MobileShowcase({ project: p }: { project: Project }) {
  if (!p.media.mobile) return null;
  return (
    <section aria-labelledby='case-mobile' className='grid-site items-center gap-y-10'>
      <div className='col-span-full lg:col-span-4 lg:col-start-2'>
        <h2 id='case-mobile' data-anim='cs-label' className='t-mono text-mute'>
          390 px — the same story, rebuilt for touch
        </h2>
        <p data-anim='cs-fade' className='t-body-l mt-4 text-bone'>
          {p.mobileNote}
        </p>
      </div>
      {p.media.mobileSecondary ? (
        // Two phones (Farsha: English night + Arabic day), the second set lower; they move as one.
        <div className='col-span-full flex justify-center lg:col-span-5 lg:col-start-7'>
          <div data-anim='showcase-phone' className='flex items-start gap-4 lg:gap-8' style={{ color: p.palette.fg }}>
            <div data-anim='showcase-depth' className='flex items-start gap-4 lg:gap-8'>
              <PhoneFrame className='w-[min(42vw,200px)] lg:w-[240px]'>
                <ProjectMedia image={p.media.mobile} sizes='(min-width:1024px) 240px, 42vw' anim='phone-shot' />
              </PhoneFrame>
              <PhoneFrame className='mt-12 w-[min(42vw,200px)] lg:mt-20 lg:w-[240px]'>
                <ProjectMedia image={p.media.mobileSecondary} sizes='(min-width:1024px) 240px, 42vw' anim='phone-shot' />
              </PhoneFrame>
            </div>
          </div>
        </div>
      ) : (
        <div className='col-span-full flex justify-center lg:col-span-4 lg:col-start-7'>
          <div data-anim='showcase-phone' className='w-[240px] lg:w-[280px]' style={{ color: p.palette.fg }}>
            <div data-anim='showcase-depth'>
              <PhoneFrame>
                <ProjectMedia image={p.media.mobile} sizes='(min-width:1024px) 280px, 240px' anim='phone-shot' />
              </PhoneFrame>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

/** Motion highlights (DESIGN.md §3.3.6). */
export function MotionHighlights({ project: p }: { project: Project }) {
  return (
    <section aria-labelledby='case-highlights' className='grid-site'>
      <h2 id='case-highlights' data-anim='cs-label' className='t-mono col-span-full mb-8 text-mute'>
        <span className='text-lilac'>({p.highlightsLabel})</span> Highlights
      </h2>
      <ol className='col-span-full'>
        {p.highlights.map((h, i) => (
          <li key={h.title} data-anim='hl-row' className='relative py-7 lg:py-9'>
            <span data-anim='hl-line' aria-hidden='true' className='absolute inset-x-0 top-0 h-px origin-left bg-line' />
            <div className='grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] gap-x-(--gutter) gap-y-3'>
              <span className='mask col-span-2 lg:col-span-1'>
                <span data-anim='hl-rise' className='t-mono block text-lilac'>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </span>
              <span className='col-span-2 justify-self-end lg:order-last lg:col-span-1 lg:col-start-12'>
                <span data-anim='hl-tag' className='t-mono-s inline-flex h-8 items-center rounded-full border border-line px-3 whitespace-nowrap text-bone'>
                  {h.tag}
                </span>
              </span>
              <h3 className='col-span-full lg:col-span-4 lg:col-start-2'>
                <span className='mask'>
                  <span data-anim='hl-rise' className='t-h3 block'>
                    {h.title}
                  </span>
                </span>
              </h3>
              <p data-anim='hl-desc' className='measure col-span-full text-mute lg:col-span-5 lg:col-start-6'>
                {h.body}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Palette & type (DESIGN.md §3.3.7). */
export function PaletteStrip({ project: p }: { project: Project }) {
  return (
    <section aria-labelledby='case-palette' className='wrap-site'>
      <h2 id='case-palette' data-anim='cs-label' className='t-mono mb-8 text-mute'>
        Palette &amp; type
      </h2>
      <ul className='grid grid-cols-2 gap-px overflow-hidden rounded-[16px] lg:grid-cols-4'>
        {p.palette.swatches.map(hex => {
          const label = contrast(hex, p.palette.fg) >= 4.5 ? p.palette.fg : p.palette.bg;
          return (
            <li
              key={hex}
              data-anim='swatch'
              className='flex h-24 items-end p-4 lg:h-60 lg:p-5'
              style={{ backgroundColor: hex, color: label, boxShadow: 'inset 0 0 0 1px rgb(255 255 255 / 0.06)' }}
            >
              <span className='t-mono'>{hex}</span>
            </li>
          );
        })}
      </ul>
      <p data-anim='cs-fade' className='t-mono mt-5 text-mute'>
        Fonts: {p.fonts}
      </p>
    </section>
  );
}

/** Stack pills (DESIGN.md §3.3.8). */
export function StackList({ project: p }: { project: Project }) {
  return (
    <section aria-labelledby='case-stack' className='grid-site'>
      <h2 id='case-stack' data-anim='cs-label' className='t-mono col-span-full text-mute lg:col-span-3'>
        Stack
      </h2>
      <ul className='col-span-full mt-4 flex flex-wrap gap-2 lg:col-span-8 lg:col-start-5 lg:mt-0'>
        {p.stack.map(s => (
          <li key={s} data-anim='pill'>
            <span className='t-mono-s inline-flex h-9 items-center rounded-full border border-line px-4 text-bone'>{s}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Links row (DESIGN.md §3.3.9). */
export function CaseLinks({ project: p }: { project: Project }) {
  return (
    <section aria-label='Project links' className='grid-site'>
      <div data-anim='cs-fade' className='col-span-full flex flex-col gap-3 sm:flex-row lg:col-span-8 lg:col-start-5'>
        <Button href={p.links.live} size='l' icon={<ArrowUpRight />} className='w-full sm:w-auto'>
          Visit live site
        </Button>
        <Button href={p.links.source} variant='outline' size='l' icon={<ArrowUpRight />} className='w-full text-bone sm:w-auto'>
          View source on GitHub
        </Button>
      </div>
    </section>
  );
}

/** Next case (DESIGN.md §3.3.10). The last project wraps to the first. */
export function NextProject({ next }: { next: Project }) {
  // The title shares the row with the peek on desktop: a word of 8+ letters (NOCTURNE, MOUNTAIN)
  // at the full mega size would run into it, so those titles step down to fit the 7 columns.
  const longWord = Math.max(...next.title.split(/\s+/).map(w => [...w].length)) >= 8;
  return (
    <section aria-label='Next case study' data-anim='next' className='relative overflow-hidden' style={{ color: next.palette.fg }}>
      <div
        data-anim='next-bg'
        aria-hidden='true'
        className='absolute inset-0 origin-bottom'
        style={{ backgroundColor: next.palette.bg }}
      />
      <TransitionLink
        href={`/work/${next.slug}`}
        label={next.title}
        data-cursor='view'
        data-cursor-label='Next'
        className='grid-site relative min-h-[56svh] items-center py-16 lg:min-h-[70vh]'
      >
        <div className='col-span-full lg:col-span-7'>
          <p className='t-mono' style={{ color: next.palette.muted }}>
            Next case ({next.index})
          </p>
          <p className={cn('t-mega mt-6', longWord && 'lg:text-[min(7vw,7.5rem)]')} data-anim='next-title'>
            {next.title}
          </p>
          <span className='mt-8 inline-flex items-center gap-2 font-medium' style={{ color: next.palette.accentText }}>
            View case study <ArrowRight />
          </span>
        </div>
        <div className='hidden lg:col-span-5 lg:col-start-8 lg:block'>
          <div data-anim='next-peek' className='overflow-hidden rounded-[16px]'>
            <div data-anim='next-peek-img'>
              <ProjectMedia image={next.media.desktop} sizes='(min-width:1024px) 33vw, 0px' anim='next-shot' />
            </div>
          </div>
        </div>
      </TransitionLink>
    </section>
  );
}
