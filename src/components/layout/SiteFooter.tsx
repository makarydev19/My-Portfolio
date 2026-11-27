import { FooterMotion } from '@/animations/islands';
import { ArrowUp } from '@/components/icons/arrows';
import { ExternalLink } from '@/components/ui/ExternalLink';
import { site } from '@/content/site';

/** Footer on every page (DESIGN.md §3.1). */
export function SiteFooter() {
  const { contact, social } = site;
  const socials = [
    { label: 'GitHub', href: social.github },
    { label: 'Instagram', href: social.instagram },
    ...(social.linkedin ? [{ label: 'LinkedIn', href: social.linkedin }] : []),
  ];
  return (
    <footer id='site-footer' data-motion='footer' className='relative overflow-hidden bg-ink pt-16 lg:pt-24'>
      <FooterMotion />
      <div className='grid-site gap-y-10'>
        <div data-anim='footer-col' className='col-span-full lg:col-span-6'>
          <p className='t-mono text-bone'>© 2026 Makary Yasser</p>
          <p className='mt-2 max-w-[36ch] text-mute'>Designed &amp; built by me with Next.js, GSAP &amp; Lenis.</p>
        </div>
        <div data-anim='footer-col' className='col-span-full md:col-span-4 lg:col-span-3 lg:col-start-7'>
          <h2 className='t-mono-s mb-3 text-mute'>Social</h2>
          <ul>
            {socials.map(s => (
              <li key={s.label}>
                <ExternalLink href={s.href} className='inline-flex min-h-11 items-center gap-1.5 text-bone'>
                  <span className='link-u'>{s.label}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
        <div data-anim='footer-col' className='col-span-full md:col-span-4 lg:col-span-3 lg:col-start-10'>
          <h2 className='t-mono-s mb-3 text-mute'>Contact</h2>
          <ul>
            <li>
              <a href={`mailto:${contact.emailPrimary}`} className='inline-flex min-h-11 items-center text-bone [overflow-wrap:anywhere]'>
                <span className='link-u'>{contact.emailPrimary}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.emailSecondary}`} className='inline-flex min-h-11 items-center text-bone [overflow-wrap:anywhere]'>
                <span className='link-u'>{contact.emailSecondary}</span>
              </a>
            </li>
            <li>
              <a href={contact.phone.href} className='inline-flex min-h-11 items-center text-bone'>
                <span className='link-u'>{contact.phone.display}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div aria-hidden='true' className='mt-12 overflow-hidden select-none'>
        <div
          data-anim='footer-wordmark'
          className='t-display text-center text-[17vw] leading-[0.8] whitespace-nowrap text-bone/[0.06]'
          style={{ marginBottom: '-0.06em' }}
        >
          MAKEND
        </div>
      </div>

      <div className='wrap-site flex justify-end pt-4 pb-[max(24px,env(safe-area-inset-bottom))]'>
        <a href='#top' data-magnetic='' className='t-mono inline-flex min-h-11 items-center gap-2 text-mute hover:text-bone'>
          <span data-magnetic-label='' className='inline-flex items-center gap-2'>
            Back to top <ArrowUp />
          </span>
        </a>
      </div>
    </footer>
  );
}
