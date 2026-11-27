import { cn } from '@/lib/cn';

type P = { className?: string };
const base = 'inline-block shrink-0';

/** ↗ external / outbound */
export function ArrowUpRight({ className }: P) {
  return (
    <svg viewBox='0 0 16 16' fill='none' aria-hidden='true' focusable='false' className={cn(base, 'size-[0.9em]', className)}>
      <path d='M4.5 11.5 11.5 4.5M5.5 4.5h6v6' stroke='currentColor' strokeWidth='1.5' strokeLinecap='square' />
    </svg>
  );
}

/** → internal */
export function ArrowRight({ className }: P) {
  return (
    <svg viewBox='0 0 16 16' fill='none' aria-hidden='true' focusable='false' className={cn(base, 'size-[0.9em]', className)}>
      <path d='M2.5 8h10M9 4.5 12.5 8 9 11.5' stroke='currentColor' strokeWidth='1.5' strokeLinecap='square' />
    </svg>
  );
}

/** ↓ in-page */
export function ArrowDown({ className }: P) {
  return (
    <svg viewBox='0 0 16 16' fill='none' aria-hidden='true' focusable='false' className={cn(base, 'size-[0.9em]', className)}>
      <path d='M8 2.5v10M4.5 9 8 12.5 11.5 9' stroke='currentColor' strokeWidth='1.5' strokeLinecap='square' />
    </svg>
  );
}

/** ↑ back to top */
export function ArrowUp({ className }: P) {
  return (
    <svg viewBox='0 0 16 16' fill='none' aria-hidden='true' focusable='false' className={cn(base, 'size-[0.9em]', className)}>
      <path d='M8 13.5v-10M4.5 7 8 3.5 11.5 7' stroke='currentColor' strokeWidth='1.5' strokeLinecap='square' />
    </svg>
  );
}

/** + glyph (Services rows) */
export function Plus({ className }: P) {
  return (
    <svg viewBox='0 0 24 24' fill='none' aria-hidden='true' focusable='false' className={cn(base, 'size-6', className)}>
      <path d='M12 3v18M3 12h18' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  );
}

/** ✓ */
export function Check({ className }: P) {
  return (
    <svg viewBox='0 0 16 16' fill='none' aria-hidden='true' focusable='false' className={cn(base, 'size-[0.9em]', className)}>
      <path d='m3 8.5 3.2 3L13 4.5' stroke='currentColor' strokeWidth='1.6' strokeLinecap='square' />
    </svg>
  );
}
