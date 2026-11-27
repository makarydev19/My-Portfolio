import type { ReactNode } from 'react';
import { TransitionLink } from '@/animations/TransitionLink';
import { cn } from '@/lib/cn';
import { ExternalLink } from './ExternalLink';

type Variant = 'primary' | 'outline' | 'text' | 'ink';
type Size = 'm' | 'l';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-lilac text-ink',
  ink: 'bg-ink text-paper',
  outline: 'border border-current/25 hover:border-current',
  text: 'px-0! h-auto! min-h-11 underline-offset-4',
};
const SIZES: Record<Size, string> = { m: 'h-11 px-5 text-[15px]', l: 'h-[52px] px-6 text-base lg:h-14' };

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  magnetic?: boolean;
  /** Transition label for internal routes. */
  label?: string;
  className?: string;
};

/**
 * Pill button / link (DESIGN.md §6.1). Internal routes use TransitionLink, hashes stay anchors
 * (smooth-scrolled globally), http(s) opens in a new tab.
 */
export function Button({ href, children, variant = 'primary', size = 'm', icon, magnetic, label, className }: Props) {
  const cls = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-150',
    SIZES[size],
    VARIANTS[variant],
    className,
  );
  const inner = (
    <span data-magnetic-label={magnetic ? '' : undefined} className='inline-flex items-center gap-2'>
      {variant === 'text' ? <span className='link-u'>{children}</span> : children}
      {icon}
    </span>
  );
  const mag = magnetic ? { 'data-magnetic': '' } : {};

  if (/^https?:/.test(href)) {
    return (
      <ExternalLink href={href} className={cls} arrow={false} {...mag}>
        {inner}
      </ExternalLink>
    );
  }
  if (href.startsWith('#')) {
    return (
      <a href={href} className={cls} {...mag}>
        {inner}
      </a>
    );
  }
  return (
    <TransitionLink href={href} label={label} className={cls} {...mag}>
      {inner}
    </TransitionLink>
  );
}
