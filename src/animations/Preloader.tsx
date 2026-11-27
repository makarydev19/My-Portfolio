'use client';

import { useEffect } from 'react';
import { MQ } from '@/lib/motion';
import { $$, fontsReady, gsap } from './gsap';
import { fireIntro } from './intro';
import { useSmoothScroll } from './SmoothScroll';

const SEEN_KEY = 'mk_seen';
const wait = (ms: number) => new Promise<void>(resolve => window.setTimeout(resolve, ms));

/**
 * First-visit preloader (DESIGN.md §5.1), ≤ 1.3s. The markup (<PreloaderShell>) is server-rendered
 * and only displayed when the head script set html.has-preloader (home entry, once per session,
 * motion allowed). This component animates it, fires the hero intro at 0.95s and hides it.
 */
export function Preloader() {
  const { lock, unlock } = useSmoothScroll();

  useEffect(() => {
    const html = document.documentElement;
    const root = document.getElementById('preloader');
    if (!root || !html.classList.contains('has-preloader')) return;
    (window as Window & { __mkPre?: boolean }).__mkPre = true;
    lock('preloader');

    const mobile = !window.matchMedia(MQ.desktop).matches;
    const dist = mobile ? 84 : 120;
    const open = root.querySelector('[data-pre="open"]');
    const close = root.querySelector('[data-pre="close"]');
    const word = root.querySelector('[data-pre="word"]');
    const chars = $$(root, '[data-pre="char"]');
    let done = false;

    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        /* storage blocked: the preloader simply plays again next time */
      }
      html.classList.remove('has-preloader');
      gsap.set([root, open, close, word, ...chars], { clearProps: 'transform' });
      unlock('preloader');
      fireIntro();
    };

    const tl = gsap.timeline({ onComplete: finish });
    tl.fromTo(open, { x: 0 }, { x: -dist, duration: 0.5, ease: 'expo.out' }, 0.1).fromTo(
      close,
      { x: 0 },
      { x: dist, duration: 0.5, ease: 'expo.out' },
      0.1,
    );
    if (mobile) {
      tl.fromTo(word, { yPercent: 100, y: 0 }, { yPercent: 0, duration: 0.5, ease: 'expo.out' }, 0.1);
    } else {
      tl.set(word, { yPercent: 0, y: 0 }, 0);
      tl.fromTo(chars, { yPercent: 100 }, { yPercent: 0, duration: 0.5, stagger: 0.03, ease: 'expo.out' }, 0.1);
    }
    // Hold 0.60–0.75, then wait for fonts (capped at 0.3s extra).
    tl.call(
      () => {
        tl.pause();
        Promise.race([fontsReady(), wait(300)]).then(() => tl.resume());
      },
      [],
      0.75,
    );
    tl.fromTo(root, { yPercent: 0 }, { yPercent: -100, duration: 0.5, ease: 'power4.inOut' }, 0.75);
    tl.call(fireIntro, [], 0.95);

    return () => {
      tl.kill();
      finish();
    };
  }, [lock, unlock]);

  return null;
}
