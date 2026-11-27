'use client';

import Link from 'next/link';
import type { ComponentProps, MouseEvent } from 'react';
import { usePageTransition } from './TransitionLayer';

type Props = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: string;
  /** Destination name shown on the transition panel (desktop). */
  label?: string;
};

/** next/link that plays the page transition for internal routes (DESIGN.md §5.11). */
export function TransitionLink({ href, label, onClick, children, ...rest }: Props) {
  const { navigate } = usePageTransition();

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (rest.target && rest.target !== '_self') return;
    e.preventDefault();
    navigate(href, label);
  };

  return (
    <Link href={href} onClick={handle} {...rest}>
      {children}
    </Link>
  );
}
