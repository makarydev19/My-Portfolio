'use client';

import { useEffect } from 'react';
import { gsap } from './gsap';

/**
 * Magnetism for [data-magnetic] elements (DESIGN.md §5.13). Mounted only by <Cursor>, i.e. on a
 * fine pointer with motion allowed. Within 1.4× the element's size the element moves toward the
 * pointer by 30% of the offset and its [data-magnetic-label] by 15%. Release: elastic.out(1, 0.5).
 */
export function useMagnetic() {
  useEffect(() => {
    let frame = 0;
    let px = 0;
    let py = 0;
    const active = new Set<HTMLElement>();

    const release = (el: HTMLElement) => {
      active.delete(el);
      const label = el.querySelector<HTMLElement>('[data-magnetic-label]');
      gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
      if (label) gsap.to(label, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)', overwrite: 'auto' });
    };

    const tick = () => {
      frame = 0;
      const els = document.querySelectorAll<HTMLElement>('[data-magnetic]');
      els.forEach(el => {
        const r = el.getBoundingClientRect();
        // Remove the current magnetic offset so the hit area stays put.
        const cx = r.left + r.width / 2 - (Number(gsap.getProperty(el, 'x')) || 0);
        const cy = r.top + r.height / 2 - (Number(gsap.getProperty(el, 'y')) || 0);
        const dx = px - cx;
        const dy = py - cy;
        const inside = Math.abs(dx) < (r.width / 2) * 1.4 && Math.abs(dy) < (r.height / 2) * 1.4;
        if (inside) {
          active.add(el);
          gsap.to(el, { x: dx * 0.3, y: dy * 0.3, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
          const label = el.querySelector<HTMLElement>('[data-magnetic-label]');
          if (label) gsap.to(label, { x: dx * 0.15, y: dy * 0.15, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
        } else if (active.has(el)) {
          release(el);
        }
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => active.forEach(release);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      active.forEach(el => {
        gsap.set(el, { clearProps: 'transform' });
        const label = el.querySelector<HTMLElement>('[data-magnetic-label]');
        if (label) gsap.set(label, { clearProps: 'transform' });
      });
    };
  }, []);
}
