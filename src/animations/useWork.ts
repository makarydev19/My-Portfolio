'use client';

import type { RefObject } from 'react';
import { bracketOpen, labelAndHeading, linesReveal, once, splitLines, useSectionMotion } from './core';
import { $$, d, gsap, ScrollTrigger } from './gsap';

const INK = { '--w-bg': '#0B0B0D', '--w-fg': '#EDEAF2', '--w-muted': '#A19EAB', '--w-accent': '#CBACF9' };

/** Selected work (DESIGN.md §5.6): colour shift, bracket-open media, depth, counter, hover. */
export function useWork(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode, later }) => {
    const items = $$<HTMLElement>(root, '[data-work-item]');
    const cleanups: (() => void)[] = [];

    // ── A. Colour shift (all modes; instant under reduced motion) ──
    // The background crossfades between stacked, viewport-sized layers (opacity only, so it
    // stays on the compositor). Text colours (--w-* vars) switch once, mid-fade, instead of
    // being tweened per frame: a per-frame inherited-variable tween re-styles the whole
    // section on every frame, which costs long tasks on a throttled phone.
    const layers = $$<HTMLElement>(root, '[data-work-layer]');
    let current = '';
    let switchCall: gsap.core.Tween | null = null;
    const setTheme = (item: HTMLElement | null) => {
      const key = item?.dataset.workItem ?? 'ink';
      if (key === current) return;
      current = key;
      const vars = item
        ? {
            '--w-bg': item.dataset.bg,
            '--w-fg': item.dataset.fg,
            '--w-muted': item.dataset.muted,
            '--w-accent': item.dataset.accent,
          }
        : INK;
      const dur = mode === 'reduce' ? 0 : 0.6;
      layers.forEach(l =>
        gsap.to(l, { opacity: l.dataset.workLayer === key ? 1 : 0, duration: dur, ease: 'power3.out', overwrite: true }),
      );
      switchCall?.kill();
      if (dur === 0) gsap.set(root, vars);
      else switchCall = gsap.delayedCall(0.18, () => gsap.set(root, vars));
    };
    let lastIndex = 0;
    const step = 100 / Math.max(items.length, 1);
    items.forEach((item, i) => {
      const counter = item.querySelector<HTMLElement>('[data-anim="work-counter"]');
      ScrollTrigger.create({
        trigger: item,
        start: 'top 55%',
        end: 'bottom 45%',
        onToggle: self => {
          if (!self.isActive) return;
          setTheme(item);
          if (counter && mode === 'desktop') {
            gsap.fromTo(
              counter,
              { y: 0, yPercent: -lastIndex * step },
              { yPercent: -i * step, duration: 0.6, ease: 'expo.out', overwrite: true },
            );
          }
          lastIndex = i;
        },
        onLeaveBack: i === 0 ? () => setTheme(null) : undefined,
      });
    });
    ScrollTrigger.create({
      trigger: root,
      start: 'bottom 60%',
      onEnter: () => setTheme(null),
      onLeaveBack: () => setTheme(items[items.length - 1] ?? null),
    });
    cleanups.push(() => {
      switchCall?.kill();
      gsap.set(root, { clearProps: '--w-bg,--w-fg,--w-muted,--w-accent' });
      gsap.set(layers, { clearProps: 'opacity' });
    });

    if (mode === 'reduce') return () => cleanups.forEach(fn => fn());

    labelAndHeading(root, mode);

    items.forEach(item => {
      const frame = item.querySelector<HTMLElement>('[data-anim="frame"]');
      const phone = item.querySelector<HTMLElement>('[data-anim="work-phone"]');
      const parallax = item.querySelector<HTMLElement>('[data-anim="parallax"]');
      const depth = item.querySelector<HTMLElement>('[data-anim="work-phone-depth"]');
      const fades = $$<HTMLElement>(item, '[data-anim="work-fade"]');
      const counterWrap = item.querySelector<HTMLElement>('[data-anim="work-counter"]')?.parentElement;

      // ── B. Media reveal ──
      if (frame) {
        const tl = bracketOpen(frame, mode, { trigger: frame, start: 'top 80%' });
        if (phone && mode === 'desktop') {
          tl.fromTo(
            phone,
            { yPercent: 30, opacity: 0, rotate: 4 },
            { yPercent: 0, opacity: 1, rotate: 0, duration: 0.9, ease: 'expo.out', clearProps: 'transform,opacity' },
            0.35,
          );
        }
      }
      // Text column (title lines are split once fonts are ready).
      gsap.from(mode === 'desktop' && counterWrap ? [counterWrap, ...fades] : fades, {
        opacity: 0,
        y: 12,
        duration: d(0.8, mode),
        ease: 'expo.out',
        stagger: mode === 'mobile' ? 0 : 0.07,
        scrollTrigger: once(item.querySelector('[data-anim="work-text"]') ?? item, 'top 75%'),
      });

      // ── C. Depth (desktop only) ──
      if (mode === 'desktop') {
        if (parallax) {
          gsap.fromTo(
            parallax,
            { yPercent: -3, scale: 1.08 },
            {
              yPercent: 3,
              ease: 'none',
              scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            },
          );
        }
        if (depth) {
          gsap.fromTo(
            depth,
            { y: 60 },
            { y: -60, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 0.8 } },
          );
        }
        // ── D. Hover: phone lifts while the media link is hovered or focused ──
        const link = item.querySelector<HTMLElement>('[data-cursor="view"]');
        if (link) {
          const on = () => item.setAttribute('data-hover', '');
          const off = () => item.removeAttribute('data-hover');
          link.addEventListener('pointerenter', on);
          link.addEventListener('pointerleave', off);
          link.addEventListener('focus', on);
          link.addEventListener('blur', off);
          cleanups.push(() => {
            link.removeEventListener('pointerenter', on);
            link.removeEventListener('pointerleave', off);
            link.removeEventListener('focus', on);
            link.removeEventListener('blur', off);
            off();
          });
        }
      }
    });

    later(() => {
      $$<HTMLElement>(root, '[data-anim="lines"]').forEach(el => linesReveal(el, mode));
      items.forEach(item => {
        const title = item.querySelector<HTMLElement>('[data-anim="work-title"] a');
        if (!title) return;
        const split = splitLines(title);
        if (!split) {
          gsap.from(title, {
            opacity: 0,
            y: 12,
            duration: d(0.8, mode),
            ease: 'expo.out',
            scrollTrigger: once(item.querySelector('[data-anim="work-text"]') ?? item, 'top 75%'),
            clearProps: 'transform,opacity',
          });
          return;
        }
        gsap.from(split.lines, {
          yPercent: 100,
          duration: d(0.8, mode),
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: once(item.querySelector('[data-anim="work-text"]') ?? item, 'top 75%'),
          onComplete: () => split.revert(),
        });
      });
    });

    return () => cleanups.forEach(fn => fn());
  });
}
