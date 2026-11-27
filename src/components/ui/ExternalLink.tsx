import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { ArrowUpRight } from '@/components/icons/arrows';

/** External link: new tab, noopener, ↗ glyph and a visually hidden "(opens in a new tab)". */
export function ExternalLink({
  href,
  children,
  arrow = true,
  ...rest
}: { href: string; children: ReactNode; arrow?: boolean } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href={href} target='_blank' rel='noopener noreferrer' {...rest}>
      {children}
      {arrow ? <ArrowUpRight /> : null}
      <span className='sr-only'> (opens in a new tab)</span>
    </a>
  );
}
