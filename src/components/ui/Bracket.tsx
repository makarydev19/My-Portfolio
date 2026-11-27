import { cn } from '@/lib/cn';

/**
 * The MAKEND bracket: a 45° chevron with a square cap, 2px stroke at any size (DESIGN.md §4.4).
 * Decorative: always aria-hidden.
 */
export function Bracket({
  side,
  className,
  strokeWidth = 2,
}: {
  side: 'open' | 'close';
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox='0 0 26 52'
      fill='none'
      aria-hidden='true'
      focusable='false'
      className={cn('block overflow-visible', className)}
      preserveAspectRatio='xMidYMid meet'
    >
      <path
        d={side === 'open' ? 'M24 2 L2 26 L24 50' : 'M2 2 L24 26 L2 50'}
        stroke='currentColor'
        strokeWidth={strokeWidth}
        strokeLinecap='square'
        strokeLinejoin='miter'
        vectorEffect='non-scaling-stroke'
      />
    </svg>
  );
}
