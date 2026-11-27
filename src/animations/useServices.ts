'use client';

import type { RefObject } from 'react';
import { labelAndHeading, once, useSectionMotion } from './core';
import { $$, d, gsap } from './gsap';

/** Services (DESIGN.md §5.8). */
export function useServices(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode }) => {
    if (mode === 'reduce') return;
    labelAndHeading(root, mode);

    $$<HTMLElement>(root, '[data-anim="svc-row"]').forEach(row => {
      const line = row.querySelector('[data-anim="svc-line"]');
      const num = row.querySelector('[data-anim="svc-num"]');
      const title = row.querySelector('[data-anim="svc-title"]');
      const desc = row.querySelector('[data-anim="svc-desc"]');
      const tl = gsap.timeline({ scrollTrigger: once(row, 'top 90%') });
      tl.from(line, { scaleX: 0, transformOrigin: 'left center', duration: d(0.9, mode), ease: 'expo.out' }, 0);
      if (mode === 'mobile') {
        // One tween per row on phones.
        const body = row.firstElementChild?.nextElementSibling;
        if (body) tl.from(body, { opacity: 0, y: 16, duration: 0.6, ease: 'power3.out' }, 0);
        return;
      }
      tl.from(num, { yPercent: 100, duration: 0.7, ease: 'expo.out' }, 0)
        .from(title, { yPercent: 100, duration: 0.8, ease: 'expo.out' }, 0.08)
        .from(desc, { opacity: 0, y: 10, duration: 0.7, ease: 'power3.out' }, 0.16);
    });
  });
}
