'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { MQ } from '@/lib/motion';

/**
 * Single GSAP entry point (DESIGN.md §5.0). Import gsap / ScrollTrigger / SplitText / useGSAP
 * from here so plugins are registered exactly once, client-side.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.config({ nullTargetWarn: false });
  ScrollTrigger.config({
    // Mobile address-bar show/hide must never trigger a refresh mid-scroll.
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
  });
  gsap.defaults({ ease: 'expo.out', duration: 0.9 });
}

export type Mode = 'desktop' | 'mobile' | 'reduce';

/** The condition set every section hook passes to gsap.matchMedia(). */
export const MM_CONDITIONS = { desktop: MQ.desktop, mobile: MQ.mobile, reduce: MQ.reduce } as const;

export function modeOf(ctx: gsap.Context): Mode {
  const c = (ctx.conditions ?? {}) as Record<string, boolean>;
  if (c.reduce) return 'reduce';
  return c.desktop ? 'desktop' : 'mobile';
}

/** Duration scaled for mobile (§2.6: × 0.75). */
export const d = (seconds: number, mode: Mode) => (mode === 'mobile' ? seconds * 0.75 : seconds);

/** Stagger capped for mobile (§2.6: max 0.06). */
export const st = (seconds: number, mode: Mode) => (mode === 'mobile' ? Math.min(seconds, 0.06) : seconds);

/** Limit a staggered group to 6 animated targets on mobile; the rest move with the last one. */
export function group<T extends Element>(els: T[], mode: Mode, max = 6): (T | T[])[] {
  if (mode !== 'mobile' || els.length <= max) return els;
  return [...els.slice(0, max - 1), els.slice(max - 1)];
}

export const $$ = <T extends Element = HTMLElement>(root: ParentNode | null | undefined, sel: string) =>
  root ? Array.from(root.querySelectorAll<T>(sel)) : [];

export const fontsReady = (): Promise<unknown> =>
  typeof document !== 'undefined' && document.fonts ? document.fonts.ready : Promise.resolve();

/** Toggle will-change only while a tween runs (§5.0 rule 6). */
export const willChange = (targets: gsap.TweenTarget) => ({
  onStart: () => gsap.set(targets, { willChange: 'transform' }),
  onComplete: () => gsap.set(targets, { willChange: 'auto' }),
});

export { gsap, ScrollTrigger, SplitText, useGSAP };
