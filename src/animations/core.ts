'use client';

import type { RefObject } from 'react';
import { $$, fontsReady, gsap, MM_CONDITIONS, modeOf, SplitText, useGSAP, d, st, group, type Mode } from './gsap';

export type Api = {
  mode: Mode;
  /** Run after fonts are ready (capped), inside the matchMedia context, only if still alive. */
  later: (fn: () => void) => void;
  alive: () => boolean;
};

const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms));
export const fontsSettled = () => Promise.race([fontsReady(), wait(700)]);

/**
 * Shared scaffold for every section hook (DESIGN.md §5.14): one gsap.matchMedia() per hook with
 * { desktop, mobile, reduce }, reverted on unmount by useGSAP. The section root is the closest
 * [data-motion] ancestor of the island's anchor element.
 */
export function useSectionMotion(
  anchor: RefObject<HTMLElement | null>,
  build: (root: HTMLElement, api: Api) => void | (() => void),
) {
  useGSAP(() => {
    const root = anchor.current?.closest<HTMLElement>('[data-motion]');
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(MM_CONDITIONS, ctx => {
      let alive = true;
      const mode = modeOf(ctx);
      const api: Api = {
        mode,
        alive: () => alive,
        later: fn => {
          fontsSettled().then(() => {
            if (alive) ctx.add(fn);
          });
        },
      };
      const cleanup = build(root, api);
      return () => {
        alive = false;
        cleanup?.();
      };
    });
    return () => mm.revert();
  });
}

/** One-shot trigger defaults (§5.0 rule 2). */
export const once = (trigger: Element, start = 'top 85%'): ScrollTrigger.Vars => ({
  trigger,
  start: `clamp(${start})`,
  once: true,
  toggleActions: 'play none none none',
});

/** Section label + OutlineHeading reveals (§5.4). */
export function labelAndHeading(root: HTMLElement, mode: Mode) {
  $$(root, '[data-anim="label"]').forEach(label => {
    const line = label.querySelector('[data-anim="label-line"]');
    const text = label.querySelector('[data-anim="label-text"]');
    const tl = gsap.timeline({ scrollTrigger: once(label) });
    if (line) tl.from(line, { scaleX: 0, transformOrigin: 'left center', duration: d(0.9, mode), ease: 'expo.out' }, 0);
    if (text) tl.from(text, { opacity: 0, y: 8, duration: d(0.6, mode), ease: 'power3.out' }, 0);
  });
  $$(root, '[data-anim="heading"]').forEach(h => {
    const fill = h.querySelector('[data-anim="heading-fill"]');
    if (!fill) return;
    if (mode === 'desktop') {
      gsap.fromTo(
        fill,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: h, start: 'top 80%', end: 'top 35%', scrub: 0.6 },
        },
      );
    } else {
      gsap.fromTo(
        fill,
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.out', scrollTrigger: once(h) },
      );
    }
  });
}

/** SplitText lines rising out of masks, played once. Reverted on completion so lines re-flow. */
export function linesReveal(
  el: HTMLElement,
  mode: Mode,
  opts: { start?: string; delay?: number; duration?: number; trigger?: Element; scroll?: boolean } = {},
) {
  const split = SplitText.create(el, { type: 'lines', mask: 'lines', aria: 'none', linesClass: 'split-line' });
  const tween = gsap.from(split.lines, {
    yPercent: 100,
    duration: d(opts.duration ?? 0.9, mode),
    ease: 'expo.out',
    stagger: st(0.08, mode),
    delay: opts.delay ?? 0,
    scrollTrigger: opts.scroll === false ? undefined : once(opts.trigger ?? el, opts.start ?? 'top 85%'),
    onComplete: () => split.revert(),
  });
  return { split, tween };
}

/** Opacity/y rise for a group, once, max 6 targets on mobile. */
export function fadeGroup(
  els: HTMLElement[],
  mode: Mode,
  opts: { trigger?: Element; start?: string; y?: number; duration?: number; stagger?: number; delay?: number } = {},
) {
  if (!els.length) return;
  gsap.from(group(els, mode), {
    opacity: 0,
    y: opts.y ?? 12,
    duration: d(opts.duration ?? 0.6, mode),
    ease: 'power3.out',
    stagger: st(opts.stagger ?? 0.07, mode),
    delay: opts.delay ?? 0,
    scrollTrigger: once(opts.trigger ?? els[0], opts.start ?? 'top 85%'),
  });
}

/** Bracket-open clip reveal for a frame (§5.6B), with travelling lilac bracket strokes. */
export function bracketOpen(
  frame: HTMLElement,
  mode: Mode,
  opts: { trigger?: Element; start?: string; delay?: number; scale?: number; radius?: string; scroll?: boolean } = {},
) {
  const radius = opts.radius ?? '16px';
  const dur = d(1, mode);
  const tl = gsap.timeline({
    delay: opts.delay ?? 0,
    scrollTrigger: opts.scroll === false ? undefined : once(opts.trigger ?? frame, opts.start ?? 'top 80%'),
  });
  tl.fromTo(
    frame,
    { clipPath: `inset(0% 50% 0% 50% round ${radius})` },
    { clipPath: `inset(0% 0% 0% 0% round ${radius})`, duration: dur, ease: 'expo.out', clearProps: 'clipPath' },
    0,
  );
  const shot = frame.querySelector('[data-anim="shot"]');
  if (shot) {
    tl.fromTo(
      shot,
      { scale: opts.scale ?? 1.15 },
      { scale: 1, duration: d(1.2, mode), ease: 'expo.out', clearProps: 'scale' },
      0,
    );
  }
  const open = frame.parentElement?.querySelector('[data-anim="fb-open"]');
  const close = frame.parentElement?.querySelector('[data-anim="fb-close"]');
  if (open && close) {
    const w = () => frame.offsetWidth / 2;
    tl.fromTo(open, { x: 0, opacity: 1 }, { x: () => -w(), duration: dur, ease: 'expo.out' }, 0)
      .fromTo(close, { x: 0, opacity: 1 }, { x: () => w(), duration: dur, ease: 'expo.out' }, 0)
      .to([open, close], { opacity: 0, duration: 0.2, ease: 'none' }, dur - 0.2);
  }
  return tl;
}
