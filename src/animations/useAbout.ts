'use client';

import type { RefObject } from 'react';
import { labelAndHeading, linesReveal, once, useSectionMotion } from './core';
import { $$, d, gsap, SplitText } from './gsap';

/** About (DESIGN.md §5.5). */
export function useAbout(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode, later }) => {
    if (mode === 'reduce') return;
    labelAndHeading(root, mode);

    const portrait = root.querySelector<HTMLElement>('[data-anim="portrait"]');
    const img = root.querySelector<HTMLElement>('[data-anim="portrait-img"]');
    if (portrait) {
      const tl = gsap.timeline({ scrollTrigger: once(portrait, 'top 80%') });
      tl.fromTo(
        portrait,
        { clipPath: 'inset(0% 50% 0% 50% round 999px)' },
        { clipPath: 'inset(0% 0% 0% 0% round 999px)', duration: d(1, mode), ease: 'expo.out', clearProps: 'clipPath' },
        0,
      );
      if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1.08, duration: d(1, mode), ease: 'expo.out' }, 0);
    }

    const facts = $$<HTMLElement>(root, '[data-anim="fact"]');
    if (facts.length) {
      const tl = gsap.timeline({ scrollTrigger: once(facts[0]) });
      tl.from($$(root, '[data-anim="fact-line"]'), {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: d(0.7, mode),
        ease: 'power3.out',
        stagger: 0.07,
      }).from(
        $$(root, '[data-anim="fact-text"]'),
        { opacity: 0, y: 10, duration: d(0.7, mode), ease: 'power3.out', stagger: mode === 'mobile' ? 0.03 : 0.05 },
        0.15,
      );
    }

    const lead = root.querySelector<HTMLElement>('[data-anim="about-lead"]');
    later(() => {
      $$<HTMLElement>(root, '[data-anim="lines"]').forEach(el => linesReveal(el, mode));
      if (!lead) return;
      if (mode === 'desktop') {
        // Words brighten 0.18 → 1 on a scrub; key words warm to lilac at their turn.
        const split = SplitText.create(lead, { type: 'words', aria: 'none' });
        const keys = $$<HTMLElement>(lead, '[data-anim="key"]');
        gsap.set(keys, { color: '#EDEAF2' });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: lead, start: 'top 75%', end: 'bottom 45%', scrub: 0.5 },
        });
        tl.fromTo(split.words, { opacity: 0.18 }, { opacity: 1, ease: 'none', stagger: 0.03, duration: 0.3 }, 0);
        split.words.forEach((w, i) => {
          const key = (w as HTMLElement).closest('[data-anim="key"]');
          if (key) tl.to(key, { color: '#CBACF9', duration: 0.3, ease: 'none' }, i * 0.03);
        });
      } else {
        // Mobile: no word split, no scrub. Lines once; key words are lilac from the start (CSS).
        linesReveal(lead, mode, { duration: 0.7 / 0.75 });
      }
    });
  });
}
