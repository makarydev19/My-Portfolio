'use client';

import type { RefObject } from 'react';
import { splitLines, useSectionMotion } from './core';
import { $$, d, gsap, SplitText } from './gsap';
import { onIntro, releaseIntroGate } from './intro';

/**
 * Hero intro + scroll-out (DESIGN.md §5.2).
 * Start states are set here, then html.intro-pending is released. The timeline plays when the
 * intro fires (preloader / transition reveal / plain load), with a 2.5s fail-safe.
 */
export function useHeroIntro(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode, later, alive }) => {
    if (mode === 'reduce') {
      releaseIntroGate();
      return;
    }
    const q = (s: string) => root.querySelector<HTMLElement>(`[data-anim="${s}"]`);
    const eyebrow = q('hero-eyebrow');
    const lines = $$<HTMLElement>(root, '[data-anim="hero-line"]');
    const bo = q('hero-bo');
    const bc = q('hero-bc');
    const statement = q('hero-statement');
    const intro = q('hero-intro');
    const ctas = $$<HTMLElement>(root, '[data-anim="hero-cta"]');
    const metaLine = q('hero-meta-line');
    const metas = $$<HTMLElement>(root, '[data-anim="hero-meta"]');
    const nameWrap = q('hero-name-wrap');
    const pill = q('hero-portrait');
    const pillInner = q('hero-portrait-inner');

    // Everything that does not depend on font metrics is hidden right away.
    gsap.set(eyebrow, { opacity: 0, y: 12 });
    gsap.set([intro, ...ctas], { opacity: 0, y: 16 });
    gsap.set(metaLine, { scaleX: 0, transformOrigin: 'left center' });
    gsap.set(metas, { opacity: 0, y: 10 });
    gsap.set([bo, bc], { opacity: 0 });
    gsap.set(lines, mode === 'mobile' ? { yPercent: 110 } : { opacity: 0 });
    gsap.set(statement, { opacity: 0 });
    // Portrait: the bracket gesture. A zero-width pill at its own centre that opens outward.
    // Geometry-free (percent insets), so it is safe before fonts load. clip-path + transform only.
    const PILL_CLOSED = 'inset(0% 50% 0% 50% round 999px)';
    const PILL_OPEN = 'inset(0% 0% 0% 0% round 999px)';
    gsap.set(pill, { clipPath: PILL_CLOSED });
    gsap.set(pillInner, { scale: 1.3 });
    releaseIntroGate();

    let played = false;
    let off = () => {};
    let failsafe = 0;
    let cleanupPointer = () => {};

    later(() => {
      const tl = gsap.timeline({ paused: true });
      const s = (t: number) => d(t, mode);

      if (mode === 'desktop' && nameWrap && bo && bc) {
        const splits = lines.map(l => SplitText.create(l, { type: 'chars', aria: 'none' }));
        const chars = splits.flatMap(sp => sp.chars);
        gsap.set(chars, { yPercent: 110 });
        gsap.set(lines, { opacity: 1 });
        // Brackets start together at the horizontal centre of the name block.
        const centre = () => {
          const r = nameWrap.getBoundingClientRect();
          return r.left + r.width / 2;
        };
        const offset = (el: HTMLElement) => {
          const r = el.getBoundingClientRect();
          return centre() - (r.left + r.width / 2);
        };
        const boX = offset(bo);
        const bcX = offset(bc);
        gsap.set(bo, { x: boX });
        gsap.set(bc, { x: bcX });
        tl.to([bo, bc], { opacity: 1, duration: 0.2, ease: 'none' }, 0)
          .to([bo, bc], { x: 0, duration: 1, ease: 'expo.out' }, 0.05)
          .to(
            chars,
            { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: { each: 0.025, from: 'center' } },
            0.15,
          );
      } else {
        gsap.set(lines, { opacity: 1 });
        gsap.set(bo, { x: -24 });
        gsap.set(bc, { x: 24 });
        tl.to([bo, bc], { opacity: 1, x: 0, duration: s(0.8), ease: 'expo.out' }, 0).to(
          lines,
          { yPercent: 0, duration: s(0.9), ease: 'expo.out', stagger: 0.06 },
          0.1,
        );
      }

      tl.to(eyebrow, { opacity: 1, y: 0, duration: s(0.6), ease: 'power3.out' }, s(0.1));

      if (statement) {
        const split = splitLines(statement);
        gsap.set(statement, { opacity: 1 });
        if (split) gsap.set(split.lines, { yPercent: 100 });
        else gsap.set(statement, { opacity: 0, y: 16 });
        tl.to(
          split ? split.lines : statement,
          {
            yPercent: 0,
            duration: s(0.9),
            ease: 'expo.out',
            ...(split ? { stagger: mode === 'mobile' ? 0.06 : 0.08 } : { opacity: 1, y: 0 }),
            onComplete: () => split?.revert(),
          },
          mode === 'mobile' ? 0.3 : 0.55,
        );
      }
      tl.to([intro, ...ctas], { opacity: 1, y: 0, duration: s(0.7), ease: 'power3.out', stagger: mode === 'mobile' ? 0.06 : 0.07 }, mode === 'mobile' ? 0.4 : 0.75)
        .to(metaLine, { scaleX: 1, duration: s(0.9), ease: 'expo.out' }, mode === 'mobile' ? 0.45 : 0.85)
        .to(metas, { opacity: 1, y: 0, duration: s(0.6), ease: 'power3.out', stagger: mode === 'mobile' ? 0.05 : 0.07 }, mode === 'mobile' ? 0.5 : 0.95)
        .add(() => gsap.set([eyebrow, intro, ...ctas, metas], { clearProps: 'transform' }));

      // The portrait opens on its own small timeline, a beat after the name starts rising, and
      // only once the photo is decoded (capped), so a slow network never shows a half-painted
      // image sliding open. If the cap is hit it opens over the blur placeholder.
      const pillAt = mode === 'desktop' ? 0.3 : 0.15;
      const pillTl = gsap
        .timeline({ paused: true })
        // fromTo with both strings spelled out: a plain .to() would read the computed start value,
        // which the browser serialises shortened ("inset(0% 50% round 999px)"), and GSAP would
        // then pair the numbers wrongly (the radius tweening into the bottom inset).
        .fromTo(
          pill,
          { clipPath: PILL_CLOSED },
          { clipPath: PILL_OPEN, duration: s(1.1), ease: 'expo.out', clearProps: 'clipPath' },
          0,
        )
        .to(pillInner, { scale: 1, duration: s(1.5), ease: 'expo.out' }, 0);
      const img = pill?.querySelector('img');
      const photoReady = (): Promise<unknown> =>
        !img || (img.complete && img.naturalWidth > 0)
          ? Promise.resolve()
          : Promise.race([img.decode().catch(() => {}), new Promise(r => window.setTimeout(r, 700))]);

      const play = () => {
        if (played || !alive()) return;
        played = true;
        window.clearTimeout(failsafe);
        tl.play();
        photoReady().then(() => {
          if (!alive()) return;
          gsap.delayedCall(Math.max(0, pillAt - tl.time()), () => {
            if (alive()) pillTl.play();
          });
        });
      };
      off = onIntro(play);
      failsafe = window.setTimeout(play, 2500);
    });

    // Scroll-out (desktop only): transform-only scrub.
    if (mode === 'desktop') {
      const st = { trigger: root, start: 'top top', end: 'bottom top', scrub: 0.6 };
      gsap.to(nameWrap, { yPercent: -12, ease: 'none', scrollTrigger: st });
      gsap.to(q('hero-bo-wrap'), { x: -40, ease: 'none', scrollTrigger: st });
      gsap.to(q('hero-bc-wrap'), { x: 40, ease: 'none', scrollTrigger: st });
      gsap.to(q('hero-glow'), { yPercent: 20, ease: 'none', scrollTrigger: st });
      // The photo drifts inside its pill as the hero leaves (the img is pre-scaled in CSS).
      gsap.to(pillInner, { yPercent: 7, ease: 'none', scrollTrigger: st });

      // Fine pointers: a little depth. The photo follows the pointer inside the pill while the
      // pill itself leans the other way. Two quickTo setters, transform only, no layout reads
      // per frame (the hero rect is measured on enter and resize).
      if (pill && pillInner) {
        const imgX = gsap.quickTo(pillInner, 'x', { duration: 0.9, ease: 'power3.out' });
        const imgY = gsap.quickTo(pillInner, 'y', { duration: 0.9, ease: 'power3.out' });
        const pillX = gsap.quickTo(pill, 'x', { duration: 1.1, ease: 'power3.out' });
        const pillY = gsap.quickTo(pill, 'y', { duration: 1.1, ease: 'power3.out' });
        let rect = root.getBoundingClientRect();
        const measure = () => (rect = root.getBoundingClientRect());
        const move = (e: PointerEvent) => {
          if (e.pointerType !== 'mouse') return;
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
          imgX(nx * 9);
          imgY(ny * 7);
          pillX(nx * -4);
          pillY(ny * -3);
        };
        const leave = () => {
          imgX(0);
          imgY(0);
          pillX(0);
          pillY(0);
        };
        root.addEventListener('pointerenter', measure);
        root.addEventListener('pointermove', move);
        root.addEventListener('pointerleave', leave);
        window.addEventListener('resize', measure);
        const prev = cleanupPointer;
        cleanupPointer = () => {
          prev();
          root.removeEventListener('pointerenter', measure);
          root.removeEventListener('pointermove', move);
          root.removeEventListener('pointerleave', leave);
          window.removeEventListener('resize', measure);
        };
      }
    }

    return () => {
      cleanupPointer();
      off();
      window.clearTimeout(failsafe);
    };
  });
}
