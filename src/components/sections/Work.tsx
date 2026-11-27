import { WorkMotion } from '@/animations/islands';
import { OutlineHeading } from '@/components/ui/OutlineHeading';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { projects, site } from '@/content/site';
import { WorkItem } from './WorkItem';

/**
 * Selected work, the chameleon section (DESIGN.md §3.2.3). Background/text colours come from
 * --w-* variables on #work, tweened per project by useWork. Defaults: ink / bone / mute / lilac.
 */
export function Work() {
  return (
    <section id='work' data-motion='work' aria-labelledby='work-heading' className='work section-y'>
      <WorkMotion />
      <div className='grid-site'>
        <div className='col-span-full'>
          <SectionLabel index='02' title='Selected work' meta={site.work.meta} tone='work' />
          <OutlineHeading id='work-heading' text={site.work.heading} />
        </div>
        <p data-anim='lines' className='t-body-l w-muted measure col-span-full mt-5 lg:col-span-6 lg:mt-8'>
          {site.work.intro}
        </p>
      </div>
      <ol className='mt-16 flex flex-col gap-24 lg:mt-24 lg:gap-40'>
        {projects.map((p, i) => (
          <WorkItem key={p.slug} project={p} position={i} eager={i === 0} />
        ))}
      </ol>
    </section>
  );
}
