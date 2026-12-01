'use client';

import type { RefObject } from 'react';
import { bracketOpen, fadeGroup, linesReveal, once, splitLines, useSectionMotion } from './core';
import { $$, d, gsap, ScrollTrigger, SplitText } from './gsap';
import { onIntro, releaseIntroGate } from './intro';

/** Case study page (DESIGN.md §5.12). */
export function useCaseStudy(anchor: RefObject<HTMLElement | null>) {
  useSectionMotion(anchor, (root, { mode, later, alive }) => {
    if (mode === 'reduce') {
      releaseIntroGate();
      return;
    }
    const cleanups: (() => void)[] = [];
    const q = (s: string) => root.querySelector<HTMLElement>(`[data-anim="${s}"]`);

    // ── Hero intro ──
    const mono = q('ch-mono');
    const title = q('ch-title');
    const fades = $$<HTMLElement>(root, '[data-anim="ch-fade"]');
    const frameWrap = q('ch-frame');
    const frame = frameWrap?.querySelector<HTMLElement>('[data-anim="frame"]') ?? null;
    gsap.set(mono, { opacity: 0, y: 10 });
    gsap.set(fades, { opacity: 0, y: 12 });
    gsap.set(title, { opacity: 0 });
    if (frame) {
      gsap.set(frame, { clipPath: 'inset(0% 50% 0% 50% round 16px)' });
    }
    releaseIntroGate();

    let played = false;
    let failsafe = 0;
    let off = () => {};
    later(() => {
      const tl = gsap.timeline({ paused: true });
      tl.to(mono, { opacity: 1, y: 0, duration: d(0.6, mode), ease: 'power3.out' }, 0);
      if (title) {
        gsap.set(title, { opacity: 1 });
        if (mode === 'desktop') {
          // Words wrap the chars so a multi-word title breaks between words, not mid-word.
          const split = SplitText.create(title, { type: 'words,chars', aria: 'none' });
          gsap.set(split.chars, { yPercent: 110 });
          tl.to(split.chars, { yPercent: 0, duration: 1.1, ease: 'expo.out', stagger: { each: 0.025, from: 'center' } }, 0.1);
        } else {
          const split = splitLines(title);
          // Rejected split: the title still rises as one block inside its .mask wrapper.
          const targets = split ? split.lines : title;
          gsap.set(targets, { yPercent: 110 });
          tl.to(targets, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, onComplete: () => split?.revert() }, 0.1);
        }
      }
      tl.to(fades, { opacity: 1, y: 0, duration: d(0.7, mode), ease: 'power3.out', stagger: mode === 'mobile' ? 0.05 : 0.07 }, 0.4);
      if (frame) {
        const reveal = bracketOpen(frame, mode, { scroll: false, scale: 1.1 });
        reveal.pause(0);
        tl.add(() => {
          reveal.play();
        }, 0.5);
      }
      const play = () => {
        if (played || !alive()) return;
        played = true;
        window.clearTimeout(failsafe);
        tl.play();
      };
      off = onIntro(play);
      failsafe = window.setTimeout(play, 2500);
    });

    // ── Body sections ──
    $$<HTMLElement>(root, '[data-anim="cs-label"]').forEach(el =>
      gsap.from(el, { opacity: 0, y: 8, duration: d(0.6, mode), ease: 'power3.out', scrollTrigger: once(el) }),
    );
    $$<HTMLElement>(root, '[data-anim="cs-fade"]').forEach(el =>
      gsap.from(el, { opacity: 0, y: 12, duration: d(0.8, mode), ease: 'power3.out', scrollTrigger: once(el, 'top 85%') }),
    );
    later(() => {
      $$<HTMLElement>(root, '[data-anim="cs-lines"]').forEach(el => linesReveal(el, mode, { start: 'top 80%' }));
    });

    // Scroll-through
    const st = q('st-section');
    if (st) {
      const stFrame = st.querySelector<HTMLElement>('[data-anim="frame"]');
      const img = q('st-image');
      const body = img?.parentElement;
      const progress = q('st-progress');
      if (mode === 'desktop' && img && body) {
        const distance = () => Math.max(0, img.offsetHeight - body.clientHeight);
        let last = -1;
        gsap.to(img, {
          y: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: st,
            start: 'top 15%',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: self => {
              const v = Math.round(self.progress * 100);
              if (progress && v !== last) {
                last = v;
                progress.textContent = `Scroll ${String(v).padStart(2, '0')}%`;
              }
            },
          },
        });
        // The tall image loads lazily: refresh once it has a height.
        const imgEl = img.querySelector('img');
        if (imgEl && !imgEl.complete) {
          const onLoad = () => ScrollTrigger.refresh();
          imgEl.addEventListener('load', onLoad, { once: true });
          cleanups.push(() => imgEl.removeEventListener('load', onLoad));
        }
      } else if (stFrame) {
        bracketOpen(stFrame, mode, { start: 'top 85%' });
      }
    }

    // NOCTURNE gallery
    $$<HTMLElement>(root, '[data-anim="gallery-item"]').forEach((item, i) => {
      const f = item.querySelector<HTMLElement>('[data-anim="frame"]');
      if (f) bracketOpen(f, mode, { trigger: item.parentElement ?? item, start: 'top 80%', delay: mode === 'desktop' ? i * 0.12 : 0 });
    });

    // Phone showcase
    const phone = q('showcase-phone');
    const depth = q('showcase-depth');
    if (phone) {
      if (mode === 'desktop') {
        gsap.from(phone, { y: 80, rotate: -4, duration: 1, ease: 'expo.out', scrollTrigger: once(phone, 'top 80%') });
        if (depth) {
          gsap.fromTo(
            depth,
            { y: 40 },
            { y: -40, ease: 'none', scrollTrigger: { trigger: phone, start: 'top bottom', end: 'bottom top', scrub: 0.6 } },
          );
        }
      } else {
        gsap.from(phone, { y: 40, opacity: 0, duration: 0.75, ease: 'expo.out', scrollTrigger: once(phone, 'top 85%') });
      }
    }

    // Motion highlight rows
    $$<HTMLElement>(root, '[data-anim="hl-row"]').forEach(row => {
      const tl = gsap.timeline({ scrollTrigger: once(row, 'top 88%') });
      tl.from(row.querySelector('[data-anim="hl-line"]'), { scaleX: 0, transformOrigin: 'left center', duration: d(0.8, mode), ease: 'expo.out' }, 0);
      if (mode === 'mobile') {
        tl.from(row.querySelector('[data-anim="hl-line"]')?.nextElementSibling ?? row, { opacity: 0, y: 16, duration: 0.6, ease: 'power3.out' }, 0);
        return;
      }
      tl.from($$(row, '[data-anim="hl-rise"]'), { yPercent: 100, duration: 0.8, ease: 'expo.out', stagger: 0.06 }, 0.1)
        .from(row.querySelector('[data-anim="hl-desc"]'), { opacity: 0, y: 10, duration: 0.8, ease: 'power3.out' }, 0.2)
        .from(row.querySelector('[data-anim="hl-tag"]'), { scale: 0.8, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0.2);
    });

    // Palette swatches
    const swatches = $$<HTMLElement>(root, '[data-anim="swatch"]');
    if (swatches.length) {
      if (mode === 'desktop') {
        gsap.fromTo(
          swatches,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'expo.out', stagger: 0.07, clearProps: 'clipPath', scrollTrigger: once(swatches[0]) },
        );
      } else fadeGroup(swatches, mode, { y: 12 });
    }

    // Stack pills (max 10 staggered, the rest together)
    const pills = $$<HTMLElement>(root, '[data-anim="pill"]');
    if (pills.length) {
      const targets = pills.length > 10 ? [...pills.slice(0, 9), pills.slice(9)] : pills;
      gsap.from(targets, { opacity: 0, y: 8, duration: d(0.5, mode), ease: 'power3.out', stagger: 0.04, scrollTrigger: once(pills[0], 'top 90%') });
    }

    // Next project
    const next = q('next');
    if (next) {
      const bg = q('next-bg');
      const nextTitle = q('next-title');
      const tl = gsap.timeline({ scrollTrigger: once(next, 'top 80%') });
      if (bg) tl.from(bg, { scaleY: 0, transformOrigin: 'bottom center', duration: d(0.9, mode), ease: 'power4.inOut' }, 0);
      if (nextTitle) tl.from(nextTitle, { yPercent: 40, opacity: 0, duration: d(0.9, mode), ease: 'expo.out' }, 0.4);

      if (mode === 'desktop') {
        const peek = q('next-peek');
        const peekImg = q('next-peek-img');
        const link = next.querySelector<HTMLElement>('a');
        if (peek && peekImg && link && nextTitle) {
          gsap.set(peek, { clipPath: 'inset(0% 0% 0% 30% round 16px)' });
          gsap.set(peekImg, { scale: 1.08 });
          const enter = () => {
            gsap.to(nextTitle, { x: 24, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
            gsap.to(peek, { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
            gsap.to(peekImg, { scale: 1, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
          };
          const leave = () => {
            gsap.to(nextTitle, { x: 0, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
            gsap.to(peek, { clipPath: 'inset(0% 0% 0% 30% round 16px)', duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
            gsap.to(peekImg, { scale: 1.08, duration: 0.6, ease: 'expo.out', overwrite: 'auto' });
          };
          link.addEventListener('pointerenter', enter);
          link.addEventListener('pointerleave', leave);
          link.addEventListener('focus', enter);
          link.addEventListener('blur', leave);
          cleanups.push(() => {
            link.removeEventListener('pointerenter', enter);
            link.removeEventListener('pointerleave', leave);
            link.removeEventListener('focus', enter);
            link.removeEventListener('blur', leave);
          });
        }
      }
    }

    return () => {
      off();
      window.clearTimeout(failsafe);
      cleanups.forEach(fn => fn());
    };
  });
}
