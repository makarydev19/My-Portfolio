'use client';

import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { MQ } from '@/lib/motion';
import { gsap, ScrollTrigger } from './gsap';
import { fireIntro, resetIntro } from './intro';
import { useSmoothScroll } from './SmoothScroll';

type Phase = 'idle' | 'covering' | 'covered' | 'revealing';
type Kind = 'desktop' | 'mobile' | 'reduce';

type TransitionCtx = {
  navigate: (href: string, label?: string) => void;
  /** Called by <PageEnter> every time a route mounts. */
  onPageEnter: () => void;
};

const Ctx = createContext<TransitionCtx>({ navigate: () => {}, onPageEnter: () => {} });
export const usePageTransition = () => useContext(Ctx);

const HEADER_OFFSET = -72;

const kindNow = (): Kind =>
  window.matchMedia(MQ.reduce).matches ? 'reduce' : window.matchMedia(MQ.desktop).matches ? 'desktop' : 'mobile';

/**
 * After a route change, focus the new page's h1, or, when the URL targets a section (/#work),
 * that section's heading: focusing the off-screen hero h1 would send the next Tab back to the top.
 */
function focusHeading() {
  const hash = window.location.hash;
  const section = hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
  const target = section ? (section.querySelector<HTMLElement>('h2') ?? section) : document.querySelector<HTMLElement>('main h1');
  if (!target) return;
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/**
 * Page transitions (DESIGN.md §5.11).
 * Cover → router.push → new route mounts (<PageEnter>) → scroll reset + refresh → reveal → intro.
 * Desktop: two lilac half panels close like "< >" and part again. Mobile: one panel, one transform
 * per phase. Reduced motion: 150ms opacity out/in on <main>. Back/forward plays the reveal only.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollTo, lock, unlock } = useSmoothScroll();

  const layerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const singleRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const phase = useRef<Phase>('idle');
  const kind = useRef<Kind>('desktop');
  const failsafe = useRef<number | undefined>(undefined);
  const firstMount = useRef(true);
  const pathRef = useRef(pathname);
  const [label, setLabel] = useState('');
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    pathRef.current = pathname;
  }, [pathname]);

  const resetScroll = useCallback(() => {
    scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [scrollTo]);

  const setCovered = useCallback((k: Kind) => {
    if (k === 'desktop') {
      gsap.set(leftRef.current, { xPercent: 0, visibility: 'visible' });
      gsap.set(rightRef.current, { xPercent: 0, visibility: 'visible' });
    } else if (k === 'mobile') {
      gsap.set(singleRef.current, { yPercent: 0, visibility: 'visible' });
    } else {
      gsap.set('#main', { opacity: 0 });
    }
  }, []);

  const reveal = useCallback(() => {
    window.clearTimeout(failsafe.current);
    if (phase.current !== 'covered') return;
    phase.current = 'revealing';
    const k = kind.current;
    const finish = () => {
      phase.current = 'idle';
      gsap.set(layerRef.current, { pointerEvents: 'none' });
      gsap.set([leftRef.current, rightRef.current, singleRef.current], { visibility: 'hidden' });
      unlock('transition');
      fireIntro();
      window.setTimeout(focusHeading, 60);
      setAnnouncement(document.title);
    };
    if (k === 'reduce') {
      gsap.fromTo('#main', { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'none', clearProps: 'opacity', onComplete: finish });
      return;
    }
    const tl = gsap.timeline({ delay: 0.1, onComplete: finish });
    if (k === 'desktop') {
      tl.to(labelRef.current, { opacity: 0, duration: 0.15, ease: 'power3.in' }, 0)
        .to(leftRef.current, { xPercent: -100, duration: 0.6, ease: 'power4.inOut' }, 0)
        .to(rightRef.current, { xPercent: 100, duration: 0.6, ease: 'power4.inOut' }, 0);
    } else {
      tl.to(singleRef.current, { yPercent: -100, duration: 0.5, ease: 'power4.inOut' });
    }
    // Let the new page's intro overlap the tail of the reveal.
    tl.call(fireIntro, [], 0.3);
  }, [unlock]);

  const navigate = useCallback<TransitionCtx['navigate']>(
    (href, text = '') => {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) {
        window.location.href = href;
        return;
      }
      if (url.pathname === window.location.pathname) {
        if (url.hash) scrollTo(url.hash, { offset: HEADER_OFFSET });
        else scrollTo(0);
        return;
      }
      if (phase.current !== 'idle') return;
      router.prefetch(url.pathname);
      resetIntro();
      const k = kindNow();
      kind.current = k;
      phase.current = 'covering';
      lock('transition');
      setLabel(text);

      const covered = () => {
        phase.current = 'covered';
        // Jump to the top while the panels hide the page, BEFORE the new route mounts. The new
        // page builds its ScrollTriggers in layout effects, which run before <PageEnter> resets
        // the scroll; created at the old page's scroll depth, its once-triggers fire and kill
        // themselves mid-refresh, which crashed ScrollTrigger on case → case navigation.
        resetScroll();
        router.push(url.pathname + url.hash, { scroll: false });
        // Fail-safe: never leave the panels up if the route is slow to commit.
        failsafe.current = window.setTimeout(reveal, 2500);
      };

      if (k === 'reduce') {
        gsap.to('#main', { opacity: 0, duration: 0.15, ease: 'none', onComplete: covered });
        return;
      }
      gsap.set(layerRef.current, { pointerEvents: 'auto' });
      const tl = gsap.timeline({ onComplete: covered });
      if (k === 'desktop') {
        tl.set([leftRef.current, rightRef.current], { visibility: 'visible' })
          .fromTo(leftRef.current, { xPercent: -100 }, { xPercent: 0, duration: 0.55, ease: 'power4.inOut' }, 0)
          .fromTo(rightRef.current, { xPercent: 100 }, { xPercent: 0, duration: 0.55, ease: 'power4.inOut' }, 0)
          .fromTo(labelRef.current, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'power3.out' }, 0.35);
      } else {
        tl.set(singleRef.current, { visibility: 'visible' }).fromTo(
          singleRef.current,
          { yPercent: 100 },
          { yPercent: 0, duration: 0.45, ease: 'power4.inOut' },
        );
      }
    },
    [router, scrollTo, lock, reveal, resetScroll],
  );

  const onPageEnter = useCallback(() => {
    const hash = window.location.hash;
    const target = hash && hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (!firstMount.current || target) {
      if (target) scrollTo(target, { immediate: true, offset: HEADER_OFFSET });
      else {
        scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
      }
    }
    requestAnimationFrame(() => ScrollTrigger.refresh());

    if (firstMount.current) {
      firstMount.current = false;
      // First load: the preloader fires the intro when it runs, otherwise start now.
      if (!document.documentElement.classList.contains('has-preloader')) requestAnimationFrame(fireIntro);
      return;
    }
    if (phase.current === 'covered') {
      requestAnimationFrame(() => requestAnimationFrame(reveal));
      return;
    }
    requestAnimationFrame(fireIntro);
  }, [scrollTo, reveal]);

  // Back / forward between routes: cover instantly, then the new route's PageEnter reveals.
  useEffect(() => {
    const onPop = () => {
      if (phase.current !== 'idle') return;
      if (window.location.pathname === pathRef.current) return;
      resetIntro();
      const k = kindNow();
      kind.current = k;
      setLabel('');
      setCovered(k);
      resetScroll();
      phase.current = 'covered';
      failsafe.current = window.setTimeout(reveal, 2500);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [reveal, setCovered, resetScroll]);

  useEffect(() => () => window.clearTimeout(failsafe.current), []);

  const value = useMemo(() => ({ navigate, onPageEnter }), [navigate, onPageEnter]);

  return (
    <Ctx.Provider value={value}>
      {children}
      <div ref={layerRef} aria-hidden='true' className='pointer-events-none fixed inset-0 z-[120] overflow-hidden'>
        <div
          ref={leftRef}
          className='invisible absolute inset-y-0 left-0 w-[calc(50%+1px)] bg-lilac'
          style={{ height: '100lvh' }}
        />
        <div
          ref={rightRef}
          className='invisible absolute inset-y-0 right-0 flex w-1/2 bg-lilac'
          style={{ height: '100lvh' }}
        />
        <div
          ref={singleRef}
          className='invisible absolute inset-x-0 top-0 bg-lilac'
          style={{ height: '100lvh' }}
        />
        <span
          ref={labelRef}
          className='t-mono absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-ink opacity-0'
        >
          {label}
        </span>
      </div>
      <div aria-live='polite' className='sr-only'>
        {announcement}
      </div>
    </Ctx.Provider>
  );
}
