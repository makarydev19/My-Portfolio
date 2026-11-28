'use client';

import { AnimatePresence, m, useReducedMotion, type Variants } from 'motion/react';
import { useLayoutEffect, useRef, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useSmoothScroll } from '@/animations/SmoothScroll';
import { TransitionLink } from '@/animations/TransitionLink';
import { site } from '@/content/site';
import { bezier } from '@/lib/motion';
import { ExternalLink } from '../ui/ExternalLink';
import { Logo } from './Logo';

const OUT_EXPO = bezier('outExpo');
const IN_OUT = bezier('inOutQuart');
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const MENU_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

/** Two lines that morph into an × (DESIGN.md §5.10). */
export function MenuIcon({ open }: { open: boolean }) {
  return (
    <span aria-hidden='true' className='relative block h-3 w-5'>
      <m.span
        className='absolute top-[3px] left-0 block h-[1.5px] w-5 bg-current'
        initial={false}
        animate={open ? { y: 2.25, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.3, ease: OUT_EXPO }}
      />
      <m.span
        className='absolute bottom-[3px] left-0 block h-[1.5px] w-5 bg-current'
        initial={false}
        animate={open ? { y: -2.25, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={{ duration: 0.3, ease: OUT_EXPO }}
      />
    </span>
  );
}

const subscribe = () => () => {};

/**
 * Full-screen menu dialog (DESIGN.md §3.1 reliability rules + §5.10 motion).
 * State lives in <SiteHeader>; this component never gates it. The panel is portalled to <body>,
 * interactive from the first frame, and AnimatePresence runs in "sync" mode so a tap during the
 * exit re-opens it immediately.
 */
export function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: (restoreFocus?: boolean) => void;
  pathname: string;
}) {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const { lock, unlock, scrollTo } = useSmoothScroll();
  const panelRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Lock/unlock runs in a layout effect so it is undone synchronously on close, before any
  // follow-up anchor scroll scheduled from the link's click handler.
  useLayoutEffect(() => {
    if (!open) return;
    lock('menu');
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';
    const inertEls = ['main', 'site-footer'].map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    inertEls.forEach(el => el.setAttribute('inert', ''));
    const raf = requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>('[data-menu-link]')?.focus({ preventScroll: true });
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      const panel = panelRef.current;
      if (e.key !== 'Tab' || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey);
      inertEls.forEach(el => el.removeAttribute('inert'));
      html.style.overflow = prevOverflow;
      unlock('menu');
    };
  }, [open, onClose, lock, unlock]);

  if (!mounted) return null;

  const panel: Variants = reduced
    ? {
        hidden: { opacity: 0 },
        shown: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.15 } },
      }
    : {
        // Curtain wipe (same behaviour as the INDEX site): the panel is revealed top → bottom,
        // then wiped away upwards on close. clip-path also clips hit-testing, so the hidden part
        // never swallows taps.
        hidden: { clipPath: 'inset(0% 0% 100% 0%)' },
        shown: {
          clipPath: 'inset(0% 0% 0% 0%)',
          transition: { duration: 0.7, ease: IN_OUT, staggerChildren: 0.06, delayChildren: 0.25 },
        },
        exit: { clipPath: 'inset(100% 0% 0% 0%)', transition: { duration: 0.6, ease: IN_OUT } },
      };
  // Link labels rise out of an overflow-hidden mask once the curtain is mostly down.
  const item: Variants = reduced
    ? { hidden: { opacity: 1 }, shown: { opacity: 1 } }
    : {
        hidden: { y: '110%' },
        shown: { y: '0%', transition: { duration: 0.7, ease: OUT_EXPO } },
      };
  const index: Variants = reduced
    ? { hidden: { opacity: 1 }, shown: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 12 },
        shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: OUT_EXPO, delay: 0.05 } },
      };
  const footer: Variants = reduced
    ? { hidden: { opacity: 1 }, shown: { opacity: 1 } }
    : {
        hidden: { opacity: 0 },
        shown: { opacity: 1, transition: { duration: 0.5, delay: 0.25 } },
      };

  const onHome = pathname === '/';

  return createPortal(
    <AnimatePresence mode='sync' initial={false}>
      {open ? (
        <m.div
          key='menu'
          ref={panelRef}
          id='mobile-menu'
          role='dialog'
          aria-modal='true'
          aria-label='Menu'
          data-lenis-prevent
          className='fixed inset-0 z-[100] flex flex-col overflow-y-auto overscroll-contain bg-ink-2 text-bone'
          variants={panel}
          initial='hidden'
          animate='shown'
          exit='exit'
        >
          <div className='grid-site h-(--header-h) shrink-0 items-center'>
            <div className='col-span-2'>
              <Logo height={18} />
            </div>
            <div className='col-span-2 col-start-3 flex justify-end md:col-start-7'>
              <button
                type='button'
                aria-expanded='true'
                aria-controls='mobile-menu'
                onClick={() => onClose()}
                className='-mr-3 inline-flex h-12 min-w-12 touch-manipulation items-center justify-center gap-2.5 px-3 text-[15px] font-medium'
              >
                <span>Close</span>
                <CloseIcon />
              </button>
            </div>
          </div>

          <nav aria-label='Menu' className='wrap-site flex-1 pt-6 pb-8'>
            <ol>
              {MENU_LINKS.map((l, i) => {
                const n = String(i + 1).padStart(2, '0');
                const content = (
                  <>
                    <m.span variants={index} className='t-mono w-7 shrink-0 pt-[0.35em] text-lilac'>
                      {n}
                    </m.span>
                    <span className='block overflow-hidden pb-[0.08em]'>
                      <m.span
                        variants={item}
                        className='t-display block will-change-transform'
                        style={{ fontSize: 'clamp(2.5rem, 10vw, 4rem)', lineHeight: 1 }}
                      >
                        {l.label}
                      </m.span>
                    </span>
                  </>
                );
                const cls = 'flex min-h-14 items-start gap-4 py-2.5 touch-manipulation';
                return (
                  <li key={l.href} className='border-b border-line first:border-t'>
                    {onHome ? (
                      <a
                        href={l.href}
                        data-menu-link=''
                        data-no-smooth=''
                        className={cls}
                        onClick={e => {
                          const target = document.getElementById(l.href.slice(1));
                          if (!target) return;
                          e.preventDefault();
                          onClose(false);
                          window.setTimeout(() => {
                            scrollTo(target, { offset: -72 });
                            history.replaceState(null, '', l.href);
                          }, 0);
                        }}
                      >
                        {content}
                      </a>
                    ) : (
                      <TransitionLink
                        href={`/${l.href}`}
                        label={l.label}
                        data-menu-link=''
                        className={cls}
                        onClick={() => onClose(false)}
                      >
                        {content}
                      </TransitionLink>
                    )}
                  </li>
                );
              })}
            </ol>

            <m.div variants={footer} className='mt-10 flex flex-col gap-5'>
              <a
                href={`mailto:${site.contact.emailPrimary}`}
                className='t-h3 inline-flex min-h-11 items-center self-start break-all'
              >
                {site.contact.emailPrimary}
              </a>
              <ul className='flex flex-wrap gap-x-6 gap-y-1'>
                <li>
                  <ExternalLink href={site.social.github} className='t-mono inline-flex min-h-11 items-center gap-1.5'>
                    GitHub
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={site.social.instagram} className='t-mono inline-flex min-h-11 items-center gap-1.5'>
                    Instagram
                  </ExternalLink>
                </li>
                {site.social.linkedin ? (
                  <li>
                    <ExternalLink href={site.social.linkedin} className='t-mono inline-flex min-h-11 items-center gap-1.5'>
                      LinkedIn
                    </ExternalLink>
                  </li>
                ) : null}
              </ul>
            </m.div>
          </nav>
        </m.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

function CloseIcon() {
  const reduced = useReducedMotion();
  return (
    <span aria-hidden='true' className='relative block h-3 w-5'>
      <m.span
        className='absolute top-[3px] left-0 block h-[1.5px] w-5 bg-current'
        initial={reduced ? false : { y: 0, rotate: 0 }}
        animate={{ y: 2.25, rotate: 45 }}
        transition={{ duration: 0.3, ease: OUT_EXPO }}
      />
      <m.span
        className='absolute bottom-[3px] left-0 block h-[1.5px] w-5 bg-current'
        initial={reduced ? false : { y: 0, rotate: 0 }}
        animate={{ y: -2.25, rotate: -45 }}
        transition={{ duration: 0.3, ease: OUT_EXPO }}
      />
    </span>
  );
}
