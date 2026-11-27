'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { cn } from '@/lib/cn';
import { MQ } from '@/lib/motion';

type Mode = 'static' | 'css' | 'gsap';
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Decorative marquee band (DESIGN.md §5.7). Server/no-JS render is static (first copy only).
 * Desktop: GSAP loop with scroll-velocity timeScale + skew. Mobile: CSS keyframes, paused
 * offscreen. Reduced motion: static. Pauses on hover.
 */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('static');
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const pick = () =>
      setMode(
        window.matchMedia(MQ.reduce).matches ? 'static' : window.matchMedia(MQ.desktop).matches ? 'gsap' : 'css',
      );
    pick();
    const queries = [MQ.reduce, MQ.desktop].map(q => window.matchMedia(q));
    queries.forEach(q => q.addEventListener('change', pick));
    return () => queries.forEach(q => q.removeEventListener('change', pick));
  }, []);

  // Mobile: pause the CSS animation offscreen.
  useEffect(() => {
    if (mode !== 'css' || !root.current) return;
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting));
    io.observe(root.current);
    return () => io.disconnect();
  }, [mode]);

  // Desktop: GSAP loop + velocity.
  useEffect(() => {
    const el = root.current;
    const t = track.current;
    if (mode !== 'gsap' || !el || !t) return;
    const loop = gsap.to(t, { xPercent: -50, duration: 28, ease: 'none', repeat: -1, paused: true });
    loop.totalTime(28 * 200); // headroom so a reversed timeScale never hits time 0
    const skewTo = gsap.quickTo(t, 'skewX', { duration: 0.4, ease: 'power3.out' });
    let settle = 0;
    let hovered = false;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: self => (self.isActive && !hovered ? loop.resume() : loop.pause()),
      onUpdate: self => {
        const v = self.getVelocity();
        const dir = self.direction;
        gsap.to(loop, { timeScale: dir * (1 + clamp(Math.abs(v) / 800, 0, 3)), duration: 0.2, overwrite: true });
        skewTo(clamp(v / 300, -6, 6));
        window.clearTimeout(settle);
        settle = window.setTimeout(() => {
          gsap.to(loop, { timeScale: dir, duration: 0.6, ease: 'power3.out', overwrite: true });
          skewTo(0);
        }, 120);
      },
    });
    if (st.isActive) loop.resume();
    const enter = () => {
      hovered = true;
      loop.pause();
    };
    const leave = () => {
      hovered = false;
      if (st.isActive) loop.resume();
    };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointerleave', leave);
    return () => {
      window.clearTimeout(settle);
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointerleave', leave);
      st.kill();
      loop.kill();
      gsap.set(t, { clearProps: 'transform' });
    };
  }, [mode]);

  const copy = (dup: boolean) => (
    <div className={cn('flex shrink-0 items-center', dup && 'marquee-dup')}>
      {items.map(item => (
        <span key={item} className='flex items-center'>
          <span className='px-6 lg:px-10'>{item}</span>
          <span className='text-lilac'>✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      ref={root}
      aria-hidden='true'
      data-mode={mode}
      data-paused={paused}
      className={cn(
        'marquee t-display flex h-[72px] items-center overflow-hidden whitespace-nowrap select-none lg:h-[120px]',
        className,
      )}
      style={{ fontSize: 'clamp(2.5rem, 1.2rem + 3.4vw, 4.5rem)', lineHeight: 1 }}
    >
      <div ref={track} className='marquee-track'>
        <div className='flex items-center text-bone/10'>
          {copy(false)}
          {copy(true)}
        </div>
      </div>
    </div>
  );
}
