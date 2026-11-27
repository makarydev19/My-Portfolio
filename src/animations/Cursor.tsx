'use client';

import { m } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from './gsap';
import { useMagnetic } from './useMagnetic';

type State = 'default' | 'link' | 'view' | 'hidden';

const SPRING = { type: 'spring', stiffness: 260, damping: 26, mass: 0.6 } as const;

/**
 * Custom cursor (DESIGN.md §5.13). Loaded with next/dynamic only when
 * (pointer: fine) and (hover: hover) and motion is allowed. No mix-blend-mode.
 * The native cursor stays visible except over [data-cursor="view"] targets.
 */
export default function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>('default');
  const [label, setLabel] = useState('View');
  const [shown, setShown] = useState(false);
  useMagnetic();

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    document.documentElement.classList.add('has-cursor');
    const xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    let first = true;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (first) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        first = false;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      setShown(true);
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      const target = t?.closest?.<HTMLElement>('[data-cursor], a, button, input, textarea, select, label');
      if (!target) return setState('default');
      const attr = target.getAttribute('data-cursor');
      if (attr === 'view') {
        setLabel(target.getAttribute('data-cursor-label') ?? 'View');
        setState('view');
      } else if (attr === 'hidden' || target.matches('input, textarea, select')) setState('hidden');
      else setState('link');
    };
    const onLeave = () => setShown(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const scale = state === 'view' ? 1 : state === 'link' ? 0.5 : 8 / 72;

  return (
    <div
      ref={wrap}
      aria-hidden='true'
      className='pointer-events-none fixed top-0 left-0 z-[130] size-0'
    >
      <m.div
        className='absolute -top-9 -left-9 flex size-[72px] items-center justify-center rounded-full border-2 border-lilac'
        initial={false}
        animate={{
          scale,
          opacity: shown && state !== 'hidden' ? 1 : 0,
          backgroundColor: state === 'link' ? 'rgba(203,172,249,0)' : 'rgba(203,172,249,1)',
        }}
        transition={SPRING}
      >
        <m.span
          className='t-mono-s font-medium text-ink'
          initial={false}
          animate={{ opacity: state === 'view' ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {label}
        </m.span>
      </m.div>
    </div>
  );
}
