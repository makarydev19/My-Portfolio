import { AboutMotion } from '@/animations/islands';
import { OutlineHeading } from '@/components/ui/OutlineHeading';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { site } from '@/content/site';

function withKeywords(text: string, keywords: string[]) {
  const re = new RegExp(`(${keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return text.split(re).map((part, i) =>
    keywords.includes(part) ? (
      <em key={i} className='key text-lilac not-italic' data-anim='key'>
        {part}
      </em>
    ) : (
      part
    ),
  );
}

/** About (DESIGN.md §3.2.2). */
export function About() {
  const { about } = site;
  return (
    <section id='about' data-motion='about' aria-labelledby='about-heading' className='section-y'>
      <AboutMotion />
      <div className='grid-site'>
        <div className='col-span-full'>
          <SectionLabel index='01' title={about.label} meta={about.meta} />
          <OutlineHeading id='about-heading' text={about.heading} />
        </div>

        {/* The portrait now lives in the hero lockup; About keeps the caption as a side label. */}
        <p className='t-mono-s col-span-full mt-10 hidden text-mute lg:col-span-3 lg:mt-20 lg:block'>
          {about.portraitCaption.split(' — ').map((part, i) => (
            <span key={part} className='block whitespace-nowrap'>
              <span aria-hidden='true' className={i === 0 ? 'mr-2 text-lilac' : 'invisible mr-2'}>
                &lt;/&gt;
              </span>
              {part}
              {i === 0 && <span className='sr-only'> — </span>}
            </span>
          ))}
        </p>

        <div className='col-span-full mt-10 lg:col-span-8 lg:col-start-5 lg:mt-20'>
          <p data-anim='about-lead' className='t-lead text-bone'>
            {withKeywords(about.lead, about.leadKeywords)}
          </p>
          <p data-anim='lines' className='t-body-l measure mt-5 text-mute lg:mt-8 lg:max-w-[calc(100%*6/8)]'>
            {about.body}
          </p>
          <dl className='mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-16 lg:grid-cols-4 lg:gap-x-6'>
            {about.facts.map(f => (
              <div key={f.label} data-anim='fact' className='relative pt-4'>
                <span data-anim='fact-line' aria-hidden='true' className='absolute inset-x-0 top-0 h-px origin-left bg-line' />
                <dt data-anim='fact-text' className='t-mono-s text-mute'>
                  {f.label}
                </dt>
                <dd data-anim='fact-text' className='mt-2 text-bone'>
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
