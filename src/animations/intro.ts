'use client';

/**
 * Tiny intro bus. A page's intro (hero, case hero) waits for `fireIntro()`, which comes from
 * the preloader (first visit), the transition reveal (client navigation) or PageEnter (plain
 * load). Listeners registered after the fire run immediately.
 */
type Listener = () => void;
let fired = false;
const listeners = new Set<Listener>();

export function onIntro(fn: Listener): () => void {
  if (fired) {
    fn();
    return () => {};
  }
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function fireIntro() {
  if (fired) return;
  fired = true;
  const list = Array.from(listeners);
  listeners.clear();
  list.forEach(fn => fn());
}

export function resetIntro() {
  fired = false;
}

export const introFired = () => fired;

/** Drop the html.intro-pending gate once GSAP owns the start states. */
export function releaseIntroGate() {
  document.documentElement.classList.remove('intro-pending');
}
