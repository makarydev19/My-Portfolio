'use client';

import { domMax, LazyMotion, MotionConfig } from 'motion/react';
import dynamic from 'next/dynamic';
import { useEffect, useState, type ReactNode } from 'react';
import { MQ } from '@/lib/motion';
import { fontsReady, ScrollTrigger } from './gsap';
import { Preloader } from './Preloader';
import { SmoothScroll, useSmoothScroll } from './SmoothScroll';
import { TransitionProvider } from './TransitionLayer';

const Cursor = dynamic(() => import('./Cursor'), { ssr: false });

/**
 * One client root for all motion (DESIGN.md §5.0): Lenis, ScrollTrigger housekeeping,
 * Motion (LazyMotion + reducedMotion="user"), page transitions, preloader and cursor.
 */
export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion='user'>
        <SmoothScroll>
          <TransitionProvider>
            {children}
            <Housekeeping />
            <Preloader />
            <CursorGate />
          </TransitionProvider>
        </SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  );
}

function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);
  return matches;
}

function CursorGate() {
  const enabled = useMedia(MQ.cursor);
  return enabled ? <Cursor /> : null;
}

/**
 * - Refresh ScrollTrigger once fonts are ready.
 * - Route in-page hash links (#work, #contact…) through Lenis (or native smooth scroll).
 */
function Housekeeping() {
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    let cancelled = false;
    fontsReady().then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('#') || a.hasAttribute('data-no-smooth')) return;
      const target = href === '#top' ? document.body : document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;
      e.preventDefault();
      scrollTo(href === '#top' ? 0 : target, { offset: href === '#top' ? 0 : -72 });
      if (href !== '#top') history.replaceState(null, '', href);
      else history.replaceState(null, '', window.location.pathname);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [scrollTo]);

  return null;
}
