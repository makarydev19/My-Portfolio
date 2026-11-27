'use client';

import { usePathname } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { usePageTransition } from './TransitionLayer';

/**
 * Mounted by app/template.tsx. Keyed by pathname so /work/a → /work/b also remounts, giving each
 * route fresh GSAP contexts and ScrollTriggers. Child layout effects (the section hooks) run
 * before this effect, so their intro listeners exist before the intro can fire.
 */
export function PageEnter({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return <Enter key={pathname}>{children}</Enter>;
}

function Enter({ children }: { children: ReactNode }) {
  const { onPageEnter } = usePageTransition();
  useEffect(() => {
    onPageEnter();
  }, [onPageEnter]);
  return <>{children}</>;
}
