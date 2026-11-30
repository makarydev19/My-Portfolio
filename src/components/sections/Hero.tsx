import Image from 'next/image';
import { HeroMotion } from '@/animations/islands';
import { ArrowDown } from '@/components/icons/arrows';
import { Bracket } from '@/components/ui/Bracket';
import { Button } from '@/components/ui/Button';
import { site } from '@/content/site';

/** Hero (DESIGN.md §3.2.1). Renders the final state; HeroMotion animates it. */
export function Hero() {
  const { person, hero } = site;
  const meta = person.location ? [...hero.meta, { label: 'Based in', value: person.location }] : hero.meta;
  const [first, last] = person.name.split(' ');

  return (
    <section
      id='top'
      data-motion='hero'
      aria-label='Introduction'
      className='relative flex min-h-[max(600px,100svh)] flex-col overflow-hidden lg:min-h-[max(640px,100svh)]'
    >
      <HeroMotion />
      <div
        aria-hidden='true'
        data-anim='hero-glow'
        className='pointer-events-none absolute inset-0 bg-[radial-gradient(24%_30%_at_80%_20%,rgba(203,172,249,0.12),transparent_70%)] lg:bg-[radial-gradient(40%_50%_at_78%_30%,rgba(203,172,249,0.12),transparent_70%)]'
      />

      <div className='grid-site relative pt-24 lg:pt-[120px]'>
        <p data-intro data-anim='hero-eyebrow' className='t-mono col-span-full text-mute lg:col-span-6'>
          {hero.eyebrow}
        </p>

        {/*
          The lockup: < MAKARY (portrait) >. Everything sits between the brackets. The h1 carries
          the full name for search and screen readers ("Makary Yasser, front-end developer"); only
          the first name is displayed. The portrait is a sibling of the h1 so its alt text is not
          read as part of the heading. Sizes are in em of the lockup, so the whole row scales as one
          and always fits the content width (see .hero-lockup in globals.css).
        */}
        <div className='hero-lockup-box col-span-full mt-8 lg:mt-12'>
          <div className='hero-lockup' data-anim='hero-name-wrap'>
            <span data-anim='hero-bo-wrap' className='hero-bo block shrink-0'>
              <span data-intro data-anim='hero-bo' className='block'>
                <Bracket side='open' className='h-[0.6em] w-auto text-lilac' />
              </span>
            </span>
            <h1 className='t-mega hero-name' data-anim='hero-name'>
              <span className='mask'>
                <span data-intro data-anim='hero-line' className='block'>
                  {first}
                </span>
              </span>
              <span className='sr-only'>
                {' '}
                {last}, front-end developer
              </span>
            </h1>
            <span data-anim='hero-portrait-wrap' className='hero-portrait block shrink-0'>
              <span
                data-intro
                data-anim='hero-portrait'
                className='relative block size-full overflow-hidden rounded-full bg-ink-2'
              >
                <span data-anim='hero-portrait-inner' className='absolute inset-0 block'>
                  <Image
                    src={person.portrait.src}
                    alt={person.portrait.alt}
                    fill
                    preload
                    fetchPriority='high'
                    placeholder='blur'
                    blurDataURL={person.portrait.blurDataURL}
                    sizes='(min-width:1024px) 20vw, 22vw'
                    quality={80}
                    className='origin-[48%_44%] scale-[1.3] object-cover object-[46%_38%] md:scale-[1.14]'
                  />
                </span>
                <span
                  aria-hidden='true'
                  className='pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-bone/10'
                />
              </span>
            </span>
            <span data-anim='hero-bc-wrap' className='hero-bc block shrink-0'>
              <span data-intro data-anim='hero-bc' className='block'>
                <Bracket side='close' className='h-[0.6em] w-auto text-lilac' />
              </span>
            </span>
          </div>
        </div>

        <p
          data-intro
          data-anim='hero-statement'
          className='t-h2 col-span-full mt-8 text-bone md:col-span-6 lg:mt-16 lg:col-span-6'
        >
          {person.tagline}
        </p>

        <div className='col-span-full mt-4 md:col-span-6 lg:col-span-4 lg:col-start-8 lg:mt-16'>
          <p data-intro data-anim='hero-intro' className='t-body-l measure text-mute'>
            {person.intro}
          </p>
          <div className='mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-6'>
            <span data-intro data-anim='hero-cta' className='block'>
              <Button
                href={hero.ctas.primary.href}
                magnetic
                size='l'
                className='w-full sm:w-auto'
                icon={<ArrowDown />}
              >
                {hero.ctas.primary.label}
              </Button>
            </span>
            <span data-intro data-anim='hero-cta' className='block text-center'>
              <Button href={hero.ctas.secondary.href} variant='text' className='text-bone'>
                {hero.ctas.secondary.label}
              </Button>
            </span>
          </div>
        </div>
      </div>

      <div className='grid-site relative mt-auto pt-12 pb-[max(24px,env(safe-area-inset-bottom))] lg:pb-10'>
        <div
          data-intro
          data-anim='hero-meta-line'
          aria-hidden='true'
          className='col-span-full h-px origin-left bg-line'
        />
        <dl className='col-span-full grid grid-cols-2 gap-x-4 gap-y-4 pt-4 lg:col-span-9 lg:grid-cols-3 lg:gap-x-6'>
          {meta.map(cell => (
            <div key={cell.label} data-intro data-anim='hero-meta'>
              <dt className='t-mono-s text-mute'>{cell.label}</dt>
              <dd className='mt-1 text-[15px] text-bone'>{cell.value}</dd>
            </div>
          ))}
        </dl>
        <div
          aria-hidden='true'
          className='hidden lg:col-span-3 lg:col-start-10 lg:row-start-2 lg:flex lg:items-end lg:justify-end lg:gap-3 lg:pt-4'
        >
          <span className='t-mono-s text-mute'>Scroll</span>
          <span className='relative block h-10 w-px overflow-hidden bg-line'>
            <span className='animate-scroll-cue absolute top-0 left-0 block h-3 w-px bg-lilac' />
          </span>
        </div>
      </div>
    </section>
  );
}
