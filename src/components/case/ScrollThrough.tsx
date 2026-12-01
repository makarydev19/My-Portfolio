import Image from 'next/image';
import { BrowserFrame } from '@/components/media/BrowserFrame';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { ExternalLink } from '@/components/ui/ExternalLink';
import type { Project } from '@/content/types';

/**
 * Scroll-through (DESIGN.md §3.3.4). Desktop: the full-page capture scrolls inside a fixed-height
 * frame (pinned scrub in useCaseStudy). Mobile / reduced: a static top crop + "View full page".
 * Projects without a full capture (NOCTURNE, INDEX, MCC, Farsha) show a gallery instead.
 */
export function ScrollThrough({ project: p }: { project: Project }) {
  if (p.media.full) {
    const full = p.media.full;
    return (
      <section aria-label='Full page scroll-through' data-anim='st-section' className='grid-site py-8 lg:py-[6vh]'>
        <div className='col-span-full lg:col-span-10 lg:col-start-2' style={{ color: '#EDEAF2' }}>
          <div className='relative'>
            <BrowserFrame url={p.host} aspect={null} bodyClassName='aspect-[9/14] lg:aspect-auto lg:h-[min(80vh,760px)]'>
              <div data-anim='st-image' className='absolute inset-x-0 top-0'>
                <Image
                  src={full.src}
                  width={full.width}
                  height={full.height}
                  alt={full.alt}
                  unoptimized
                  loading='lazy'
                  decoding='async'
                  className='block h-auto w-full'
                />
              </div>
            </BrowserFrame>
            <span
              data-anim='st-progress'
              aria-hidden='true'
              className='t-mono-s absolute top-2 right-4 hidden text-mute lg:top-2.5 lg:block'
            >
              Scroll 00%
            </span>
          </div>
          <ExternalLink href={full.src} className='t-mono mt-5 inline-flex min-h-11 items-center gap-1.5 text-lilac'>
            <span className='link-u'>View full page</span>
          </ExternalLink>
        </div>
      </section>
    );
  }

  // Two-up pairs; with an odd count the first item runs wide above the pairs.
  const gallery = p.media.gallery ?? [];
  const lead = gallery.length % 2 === 1;
  return (
    <section aria-label='Gallery' className='grid-site gap-y-10'>
      {gallery.map((g, i) => {
        const wide = lead && i === 0;
        const left = (lead ? i - 1 : i) % 2 === 0;
        return (
          <figure
            key={g.src}
            data-anim='gallery-item'
            className={
              wide
                ? 'col-span-full lg:col-span-10 lg:col-start-2'
                : left
                  ? 'col-span-full lg:col-span-6'
                  : 'col-span-full lg:col-span-6 lg:col-start-7'
            }
            style={{ color: '#EDEAF2' }}
          >
            <BrowserFrame url={p.host}>
              <ProjectMedia image={g} sizes={wide ? '(min-width:1024px) 80vw, calc(100vw - 40px)' : '(min-width:1024px) 48vw, calc(100vw - 40px)'} />
            </BrowserFrame>
            <figcaption className='t-mono mt-4 text-mute'>{g.caption}</figcaption>
          </figure>
        );
      })}
    </section>
  );
}
