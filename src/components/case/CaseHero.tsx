import { BrowserFrame } from '@/components/media/BrowserFrame';
import { ProjectMedia } from '@/components/media/ProjectMedia';
import { ExternalLink } from '@/components/ui/ExternalLink';
import type { Project } from '@/content/types';

/** Case hero (DESIGN.md §3.3.1): the only band in the project's own bg/fg. */
export function CaseHero({ project: p }: { project: Project }) {
  const meta = [
    { label: 'Role', value: p.role },
    { label: 'Type', value: p.type === 'Client project' ? 'Client website' : 'Self-initiated concept' },
    { label: 'Stack', value: p.stack.join(' · ') },
  ];
  return (
    <section aria-labelledby='case-title' className='relative'>
      <div style={{ backgroundColor: p.palette.bg, color: p.palette.fg }} className='pt-28 pb-16 lg:pt-40 lg:pb-24'>
        <div className='grid-site'>
          <p data-intro data-anim='ch-mono' className='t-mono col-span-full' style={{ color: p.palette.muted }}>
            <span style={{ color: p.palette.accentText }}>({p.index})</span>{' '}
            {['Case study', p.type, p.category, p.year].filter(Boolean).join(' · ')}
          </p>
          <h1
            id='case-title'
            tabIndex={-1}
            aria-label={p.title}
            className='t-mega col-span-full mt-6 outline-none lg:mt-8'
          >
            <span className='mask'>
              <span data-intro data-anim='ch-title' className='block'>
                {p.title}
              </span>
            </span>
          </h1>
          <p data-intro data-anim='ch-fade' className='t-lead col-span-full mt-8 lg:col-span-7 lg:mt-12'>
            {p.summary}
          </p>
          <dl className='col-span-full mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-16 lg:grid-cols-4 lg:gap-x-6'>
            {meta.map(m => (
              <div
                key={m.label}
                data-intro
                data-anim='ch-fade'
                className='border-t pt-4'
                style={{ borderColor: `color-mix(in srgb, ${p.palette.fg} 18%, transparent)` }}
              >
                <dt className='t-mono-s' style={{ color: p.palette.muted }}>
                  {m.label}
                </dt>
                <dd className='mt-2 text-[15px]'>{m.value}</dd>
              </div>
            ))}
            <div
              data-intro
              data-anim='ch-fade'
              className='border-t pt-4'
              style={{ borderColor: `color-mix(in srgb, ${p.palette.fg} 18%, transparent)` }}
            >
              <dt className='t-mono-s' style={{ color: p.palette.muted }}>
                Links
              </dt>
              <dd className='mt-1 flex flex-wrap gap-x-5 text-[15px]'>
                <ExternalLink href={p.links.live} className='inline-flex min-h-11 items-center gap-1.5'>
                  <span className='link-u'>Live site</span>
                </ExternalLink>
                <ExternalLink href={p.links.source} className='inline-flex min-h-11 items-center gap-1.5'>
                  <span className='link-u'>Source</span>
                </ExternalLink>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* The frame straddles the colour boundary into ink. */}
      <div className='relative' style={{ color: p.palette.fg }}>
        <div aria-hidden='true' className='absolute inset-x-0 top-0 h-1/2' style={{ backgroundColor: p.palette.bg }} />
        <div className='grid-site relative'>
          <div data-intro data-anim='ch-frame' className='col-span-full lg:col-span-10 lg:col-start-2'>
            <BrowserFrame url={p.host}>
              <ProjectMedia image={p.media.desktop} sizes='(min-width:1024px) 80vw, calc(100vw - 40px)' priority />
            </BrowserFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
