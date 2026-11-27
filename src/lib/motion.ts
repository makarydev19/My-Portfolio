/**
 * Motion tokens (DESIGN.md §2.6), mirrored from the CSS @theme in globals.css.
 * Durations are in seconds (GSAP / Motion units).
 */
export const EASE = {
  outExpo: { css: 'cubic-bezier(0.16, 1, 0.3, 1)', gsap: 'expo.out', bezier: [0.16, 1, 0.3, 1] },
  inOutQuart: { css: 'cubic-bezier(0.76, 0, 0.24, 1)', gsap: 'power4.inOut', bezier: [0.76, 0, 0.24, 1] },
  outQuart: { css: 'cubic-bezier(0.25, 1, 0.5, 1)', gsap: 'power3.out', bezier: [0.25, 1, 0.5, 1] },
  inQuart: { css: 'cubic-bezier(0.5, 0, 0.75, 0)', gsap: 'power3.in', bezier: [0.5, 0, 0.75, 0] },
} as const satisfies Record<string, { css: string; gsap: string; bezier: readonly [number, number, number, number] }>;

export type Bezier = [number, number, number, number];
export const bezier = (e: keyof typeof EASE) => EASE[e].bezier as unknown as Bezier;

export const SPRING = { type: 'spring', stiffness: 260, damping: 26, mass: 0.6 } as const;

export const DUR = { xs: 0.15, s: 0.3, m: 0.6, l: 0.9, xl: 1.2 } as const;

export const STAGGER = { lines: 0.08, words: 0.03, items: 0.07, mobileMax: 0.06, mobileGroup: 6 } as const;

/** Mobile multiplier for every duration (§2.6). */
export const MOBILE_SCALE = 0.75;

export const MQ = {
  desktop: '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 1023px), (pointer: coarse)',
  reduce: '(prefers-reduced-motion: reduce)',
  /** Lenis, cursor and magnetism. */
  fine: '(pointer: fine) and (prefers-reduced-motion: no-preference)',
  cursor: '(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)',
} as const;
