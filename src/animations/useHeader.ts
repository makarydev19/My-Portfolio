'use client';

import { useEffect, useState, type RefObject } from 'react';
import { MQ } from '@/lib/motion';
import { gsap, ScrollTrigger } from './gsap';

/**
 * Header behaviour (DESIGN.md §5.3):
 * - data-solid once scrollY > 80 (CSS transitions the background).
 * - Hide on scroll down / show on scroll up, on an inner wrapper. Never hides above 200px,
 *   while the menu is open, while focus is inside the header, or under reduced motion.
 * - Tracks the active home section for the nav dot.
 */
export function useHeader(
  headerRef: RefObject<HTMLElement | null>,
  innerRef: RefObject<HTMLElement | null>,
  locked: boolean,
  pathname: string,
) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    if (!header || !inner) return;
    let hidden = false;
    const reduce = window.matchMedia(MQ.reduce).matches;

    const show = () => {
      if (!hidden) return;
      hidden = false;
      gsap.to(inner, {
        yPercent: 0,
        duration: 0.3,
        ease: 'power3.out',
        overwrite: true,
        onComplete: () => gsap.set(inner, { clearProps: 'transform' }),
      });
    };
    const hide = () => {
      if (hidden || reduce) return;
      hidden = true;
      gsap.to(inner, { yPercent: -100, duration: 0.3, ease: 'power3.out', overwrite: true });
    };

    // Case-study bands can be light (Lumen), so the header is solid off the home page.
    const alwaysSolid = pathname !== '/';
    const solid = ScrollTrigger.create({
      start: 80,
      end: 'max',
      onToggle: self => header.setAttribute('data-solid', String(alwaysSolid || self.isActive)),
    });
    header.setAttribute('data-solid', String(alwaysSolid || window.scrollY > 80));

    // A route change lands with a programmatic jump (to the top, or to /#work from a case page).
    // That jump is not the visitor scrolling down, so the header stays visible while it settles;
    // otherwise they arrive with the bar, and the Menu button, hidden.
    const settleUntil = performance.now() + 900;
    const dir = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        if (performance.now() < settleUntil) return show();
        if (locked || window.scrollY < 200 || header.contains(document.activeElement)) return show();
        if (self.direction === 1) hide();
        else show();
      },
    });
    if (locked) show();

    const onFocus = () => show();
    header.addEventListener('focusin', onFocus);

    return () => {
      solid.kill();
      dir.kill();
      header.removeEventListener('focusin', onFocus);
      gsap.killTweensOf(inner);
      gsap.set(inner, { clearProps: 'transform' });
    };
  }, [headerRef, innerRef, locked, pathname]);

  // Active section (home only).
  useEffect(() => {
    const ids = ['about', 'work', 'toolkit', 'services', 'contact'];
    const triggers = ids
      .map(id => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el)
      .map(el =>
        ScrollTrigger.create({
          trigger: el,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: self => {
            if (self.isActive) setActive(el.id);
            else setActive(cur => (cur === el.id ? null : cur));
          },
        }),
      );
    return () => {
      triggers.forEach(t => t.kill());
      setActive(null);
    };
  }, [pathname]);

  return active;
}
