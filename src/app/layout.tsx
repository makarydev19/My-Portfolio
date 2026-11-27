import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { MotionRoot } from '@/animations/MotionRoot';
import { PreloaderShell } from '@/components/layout/PreloaderShell';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SkipLink } from '@/components/layout/SkipLink';
import { site } from '@/content/site';
import { body, display, mono } from './fonts';

export const metadata: Metadata = {
  metadataBase: new URL(site.meta.url),
  title: { default: site.meta.title, template: '%s · Makary Yasser' },
  description: site.meta.description,
  applicationName: 'MAKEND',
  authors: [{ name: site.person.name, url: site.social.github }],
  openGraph: {
    type: 'website',
    siteName: 'MAKEND — Makary Yasser',
    title: site.meta.title,
    description: site.meta.description,
    url: '/',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: site.meta.title, description: site.meta.description },
};

export const viewport: Viewport = {
  themeColor: '#0B0B0D',
  colorScheme: 'dark',
};

/**
 * Boot script, runs before first paint (DESIGN.md §5.0 / §5.1):
 * - html.js always; html.intro-pending only when motion is allowed (hides [data-intro] at 0.01
 *   opacity until GSAP takes over; a CSS fail-safe reveals it after 2.5s anyway).
 * - html.has-preloader on the first home visit of the session, motion allowed.
 * Without JS none of this runs, so all content renders visible.
 */
const BOOT = `(function(){var d=document.documentElement;d.classList.add('js');try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('intro-pending');if(location.pathname==='/'&&!sessionStorage.getItem('mk_seen'))d.classList.add('has-preloader')}catch(e){}setTimeout(function(){d.classList.remove('intro-pending')},2600);setTimeout(function(){if(!window.__mkPre)d.classList.remove('has-preloader')},3000)})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang='en'
      className={`${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <SkipLink />
        <PreloaderShell />
        <MotionRoot>
          <SiteHeader />
          <main id='main' tabIndex={-1} className='outline-none'>
            {children}
          </main>
          <SiteFooter />
        </MotionRoot>
      </body>
    </html>
  );
}
