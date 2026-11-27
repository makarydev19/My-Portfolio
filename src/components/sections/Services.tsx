import { ServicesMotion } from '@/animations/islands';
import { ArrowRight, Plus } from '@/components/icons/arrows';
import { OutlineHeading } from '@/components/ui/OutlineHeading';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { site } from '@/content/site';

/** Services (DESIGN.md §3.2.5): the five v1 services, verbatim. */
export function Services() {
  const { services } = site;
  return (
    <section
      id='services'
      data-motion='services'
      aria-labelledby='services-heading'
      className='section-y pb-[calc(var(--section-y)+32px)]'
    >
      <ServicesMotion />
      <div className='grid-site'>
        <div className='col-span-full'>
          <SectionLabel index='04' title='Services' meta={services.meta} />
          <OutlineHeading id='services-heading' text={services.heading} />
        </div>
        <ol className='col-span-full mt-12 lg:mt-16'>
          {services.items.map(item => {
            const n = String(item.id).padStart(2, '0');
            return (
              <li key={item.id} data-anim='svc-row' className='group relative py-7 lg:min-h-[140px] lg:py-0'>
                <span data-anim='svc-line' aria-hidden='true' className='absolute inset-x-0 top-0 h-px origin-left bg-line' />
                <div className='grid grid-cols-[repeat(var(--cols),minmax(0,1fr))] gap-x-(--gutter) lg:min-h-[140px] lg:items-center'>
                  <span className='mask col-span-full lg:col-span-1'>
                    <span data-anim='svc-num' className='t-mono block text-lilac'>
                      {n}
                    </span>
                  </span>
                  <h3 className='col-span-full mt-2 transition-transform duration-300 ease-out-quart lg:col-span-5 lg:col-start-2 lg:mt-0 lg:group-hover:translate-x-3'>
                    <span className='mask'>
                      <span
                        data-anim='svc-title'
                        className='t-h2 block'
                      >
                        {item.title}
                      </span>
                    </span>
                  </h3>
                  <div className='col-span-full mt-3 lg:col-span-4 lg:col-start-8 lg:mt-0'>
                    <p
                      data-anim='svc-desc'
                      className='t-body-l text-mute transition-colors duration-300 ease-out-quart lg:group-hover:text-bone'
                    >
                      {item.description}
                    </p>
                    {item.id === 4 ? (
                      <a href={services.proof.href} className='mt-3 inline-flex min-h-11 items-center gap-2 text-lilac'>
                        <span className='link-u'>{services.proof.label}</span>
                        <ArrowRight />
                      </a>
                    ) : null}
                  </div>
                  <span
                    aria-hidden='true'
                    className='hidden text-mute transition-transform duration-300 ease-out-quart lg:col-start-12 lg:block lg:justify-self-end lg:group-hover:rotate-45'
                  >
                    <Plus />
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
