import { ContactMotion } from '@/animations/islands';
import { ContactForm } from '@/components/ui/ContactForm';
import { CopyEmail } from '@/components/ui/CopyEmail';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { site } from '@/content/site';

/** Contact: the light paper panel (DESIGN.md §3.2.6). */
export function Contact() {
  const { contact, person } = site;
  return (
    <section
      id='contact'
      data-motion='contact'
      aria-labelledby='contact-heading'
      className='relative z-[1] -mt-8 overflow-hidden'
    >
      <ContactMotion />
      <div data-anim='contact-panel' className='on-paper rounded-t-[32px] bg-paper pt-16 pb-20 text-ink lg:pt-28 lg:pb-32'>
        <div className='grid-site gap-y-12'>
          <div className='col-span-full lg:col-span-7'>
            <SectionLabel
              index='05'
              title='Contact'
              meta={person.availability ? contact.metaAvailable : contact.meta}
              tone='paper'
            />
            <h2 id='contact-heading' data-anim='contact-heading' className='t-display'>
              {contact.heading}
            </h2>
            <div data-anim='contact-email' className='mt-10 lg:mt-12'>
              <div className='flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6'>
                <a
                  href={`mailto:${contact.emailPrimary}`}
                  className='t-h3 link-u [overflow-wrap:anywhere] lg:text-[clamp(2rem,1.2rem+3.2vw,4.25rem)]'
                >
                  {contact.emailPrimary}
                </a>
                <CopyEmail email={contact.emailPrimary} announce={contact.messages.copied} />
              </div>
              <p className='t-mono mt-6 text-ink-mute'>
                Or call{' '}
                <a href={contact.phone.href} className='link-u text-ink'>
                  {contact.phone.display}
                </a>
              </p>
            </div>
          </div>
          <div className='col-span-full lg:col-span-5 lg:col-start-8 lg:pt-10'>
            <ContactForm endpoint={contact.formEndpoint} messages={contact.messages} fallbackEmail={contact.emailPrimary} />
          </div>
        </div>
      </div>
    </section>
  );
}
