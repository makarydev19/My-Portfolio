'use client';

import type { RefObject } from 'react';
import { fadeGroup, once, useSectionMotion } from './core';
import { $$, gsap } from './gsap';

/** Footer (DESIGN.md §5.9). */
export function useFooter(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode }) => {
    if (mode === 'reduce') return;
    fadeGroup($$<HTMLElement>(root, '[data-anim="footer-col"]'), mode, { start: 'top 90%' });
    const mark = root.querySelector<HTMLElement>('[data-anim="footer-wordmark"]');
    if (!mark) return;
    if (mode === 'desktop') {
      gsap.fromTo(
        mark,
        { yPercent: 40 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 } },
      );
    } else {
      gsap.from(mark, { yPercent: 30, duration: 0.8, ease: 'expo.out', scrollTrigger: once(mark, 'top 95%') });
    }
  });
}
