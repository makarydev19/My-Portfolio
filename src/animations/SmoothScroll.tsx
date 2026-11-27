'use client';

import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { MQ } from '@/lib/motion';
import { gsap, ScrollTrigger } from './gsap';

type Target = number | string | HTMLElement;
type ScrollCtx = {
  lenis: Lenis | null;
  /** Smooth (Lenis or native) scroll to a target; `immediate` jumps. */
  scrollTo: (target: Target, opts?: { immediate?: boolean; offset?: number }) => void;
  /** Named locks: Lenis stops while any lock is held (menu, preloader, transition). */
  lock: (key: string) => void;
  unlock: (key: string) => void;
};

const Ctx = createContext<ScrollCtx>({ lenis: null, scrollTo: () => {}, lock: () => {}, unlock: () => {} });

const reducedMotion = () => window.matchMedia(MQ.reduce).matches;

function resolve(target: Target): HTMLElement | null | number {
  if (typeof target === 'number') return target;
  if (typeof target === 'string') return target === '#top' ? 0 : document.querySelector<HTMLElement>(target);
  return target;
}

/**
 * Lenis smooth scroll (DESIGN.md §5.0), created only for fine pointers with motion allowed.
 * Touch devices keep native scroll on purpose: native momentum beats any JS emulation.
 * Driven from gsap.ticker and synced to ScrollTrigger.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(new Set<string>());

  useEffect(() => {
    const mql = window.matchMedia(MQ.fine);
    let instance: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;

    const create = () => {
      if (instance || !mql.matches) return;
      instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, syncTouch: false, autoRaf: false });
      raf = (time: number) => instance?.raf(time * 1000);
      instance.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      if (locks.current.size) instance.stop();
      lenisRef.current = instance;
      setLenis(instance);
    };
    const destroy = () => {
      if (!instance) return;
      if (raf) gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      instance = null;
      lenisRef.current = null;
      setLenis(null);
    };
    const onChange = () => (mql.matches ? create() : destroy());

    create();
    mql.addEventListener('change', onChange);
    return () => {
      mql.removeEventListener('change', onChange);
      destroy();
    };
  }, []);

  const scrollTo = useCallback<ScrollCtx['scrollTo']>((target, opts = {}) => {
    const el = resolve(target);
    if (el === null) return;
    const offset = opts.offset ?? 0;
    const l = lenisRef.current;
    if (l) {
      l.scrollTo(el, opts.immediate ? { immediate: true, force: true, offset } : { offset, duration: 1.1, force: true });
      return;
    }
    const top = typeof el === 'number' ? el : el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: opts.immediate || reducedMotion() ? 'auto' : 'smooth' });
  }, []);

  const lock = useCallback((key: string) => {
    locks.current.add(key);
    lenisRef.current?.stop();
  }, []);
  const unlock = useCallback((key: string) => {
    locks.current.delete(key);
    if (!locks.current.size) lenisRef.current?.start();
  }, []);

  const value = useMemo(() => ({ lenis, scrollTo, lock, unlock }), [lenis, scrollTo, lock, unlock]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useSmoothScroll = () => useContext(Ctx);
