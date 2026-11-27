import Image from 'next/image';
import { logo } from '@/content/site';
import { cn } from '@/lib/cn';

/** Trimmed MAKEND wordmark (DESIGN.md §4.3), rendered by height. */
export function Logo({
  variant = 'light',
  height = 20,
  priority,
  className,
}: {
  variant?: 'light' | 'dark';
  height?: number;
  priority?: boolean;
  className?: string;
}) {
  const src = logo[variant];
  const width = Math.round((src.width / src.height) * height);
  return (
    <Image
      src={src.src}
      width={width}
      height={height}
      alt='MAKEND, home'
      priority={priority}
      unoptimized
      className={cn('block h-auto', className)}
      style={{ height, width }}
    />
  );
}
