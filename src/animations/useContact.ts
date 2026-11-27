'use client';

import type { RefObject } from 'react';
import { fadeGroup, labelAndHeading, linesReveal, useSectionMotion } from './core';
import { $$, d, gsap } from './gsap';

/** Contact (DESIGN.md §5.9). */
export function useContact(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode, later }) => {
    if (mode === 'reduce') return;
    labelAndHeading(root, mode);

    const panel = root.querySelector<HTMLElement>('[data-anim="contact-panel"]');
    if (panel && mode === 'desktop') {
      gsap.fromTo(
        panel,
        { yPercent: 8 },
        { yPercent: 0, ease: 'none', scrollTrigger: { trigger: root, start: 'top 90%', end: 'top 40%', scrub: 0.6 } },
      );
    }

    const heading = root.querySelector<HTMLElement>('[data-anim="contact-heading"]');
    const email = root.querySelector<HTMLElement>('[data-anim="contact-email"]');
    if (email) {
      gsap.from(email, {
        opacity: 0,
        y: 16,
        duration: d(0.7, mode),
        ease: 'power3.out',
        delay: 0.2,
        scrollTrigger: { trigger: heading ?? email, start: 'clamp(top 75%)', once: true },
      });
    }
    fadeGroup($$<HTMLElement>(root, '[data-anim="form-field"]').slice(0, 5), mode, { start: 'top 80%', y: 16 });

    later(() => {
      if (heading) linesReveal(heading, mode, { start: 'top 75%' });
    });
  });
}
