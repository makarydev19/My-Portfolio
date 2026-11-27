'use client';

import type { RefObject } from 'react';
import { labelAndHeading, once, useSectionMotion } from './core';
import { $$, d, gsap } from './gsap';

/** Toolkit (DESIGN.md §5.7). The marquee animates itself (components/ui/Marquee). */
export function useToolkit(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode }) => {
    if (mode === 'reduce') return;
    labelAndHeading(root, mode);

    $$<HTMLElement>(root, '[data-anim="tk-group"]').forEach(groupEl => {
      if (mode === 'mobile') {
        gsap.from(groupEl, { opacity: 0, y: 16, duration: d(0.8, mode), ease: 'expo.out', scrollTrigger: once(groupEl) });
        return;
      }
      const label = groupEl.querySelector('[data-anim="tk-label"]');
      const rows = $$<HTMLElement>(groupEl, '[data-anim="tk-row"]');
      const tl = gsap.timeline({ scrollTrigger: once(groupEl) });
      if (label) tl.from(label, { opacity: 0, y: 8, duration: 0.6, ease: 'power3.out' }, 0);
      rows.forEach((row, i) => {
        const at = 0.1 + i * 0.07;
        tl.from(row.querySelector('[data-anim="tk-line"]'), { scaleX: 0, transformOrigin: 'left center', duration: 0.8, ease: 'expo.out' }, at)
          .from(row.querySelector('[data-anim="tk-icon"]'), { scale: 0.6, opacity: 0, duration: 0.8, ease: 'expo.out' }, at + 0.1)
          .from(row.querySelector('[data-anim="tk-name"]'), { yPercent: 100, duration: 0.8, ease: 'expo.out' }, at + 0.1);
      });
    });
  });
}
