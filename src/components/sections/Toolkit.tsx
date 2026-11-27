import { ToolkitMotion } from '@/animations/islands';
import { TechIcon } from '@/components/icons/tech';
import { Marquee } from '@/components/ui/Marquee';
import { OutlineHeading } from '@/components/ui/OutlineHeading';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { site } from '@/content/site';

/** Toolkit (DESIGN.md §3.2.4). */
export function Toolkit() {
  const { toolkit } = site;
  const starts = toolkit.groups.map((_, gi) =>
    toolkit.groups.slice(0, gi).reduce((sum, g) => sum + g.items.length, 0),
  );
  return (
    <section id='toolkit' data-motion='toolkit' aria-labelledby='toolkit-heading' className='section-y overflow-hidden'>
      <ToolkitMotion />
      <div className='grid-site'>
        <div className='col-span-full'>
          <SectionLabel index='03' title='Toolkit' meta={toolkit.meta} />
          <OutlineHeading id='toolkit-heading' text={toolkit.heading} />
        </div>
        <div className='col-span-full mt-12 grid gap-12 lg:mt-16 lg:grid-cols-3 lg:gap-6'>
          {toolkit.groups.map((g, gi) => (
            <div key={g.label} data-anim='tk-group'>
              <h3 data-anim='tk-label' className='t-mono mb-4 text-mute'>
                {g.label}
              </h3>
              <ul>
                {g.items.map((item, ii) => {
                  const n = starts[gi] + ii + 1;
                  return (
                    <li
                      key={item.name}
                      data-anim='tk-row'
                      className='group relative flex h-[60px] items-center gap-4 transition-colors duration-150 lg:h-[72px] lg:px-3 lg:hover:bg-ink-2'
                    >
                      <span data-anim='tk-line' aria-hidden='true' className='absolute inset-x-0 top-0 h-px origin-left bg-line' />
                      <span data-anim='tk-icon' className='block'>
                        <TechIcon
                          name={item.icon}
                          className='size-6 text-bone transition-colors duration-150 group-hover:text-lilac lg:size-7'
                        />
                      </span>
                      <span className='mask'>
                        <span data-anim='tk-name' className='t-h3 block'>
                          {item.name}
                        </span>
                      </span>
                      <span className='t-mono-s ml-auto text-mute' aria-hidden='true'>
                        {String(n).padStart(2, '0')}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <Marquee items={toolkit.marquee} className='mt-16 lg:mt-24' />
    </section>
  );
}
