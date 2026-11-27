import { cn } from '@/lib/cn';

export function Chip({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        't-mono-s inline-flex h-8 items-center rounded-full border px-3 whitespace-nowrap',
        className,
      )}
    >
      {children}
    </span>
  );
}
