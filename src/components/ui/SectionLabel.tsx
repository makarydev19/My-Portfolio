import { cn } from '@/lib/cn';

/** `(02) Selected work ……… 2026 · 4 projects` with a hairline below (DESIGN.md §3.1). */
export function SectionLabel({
  index,
  title,
  meta,
  className,
  tone = 'ink',
}: {
  index: string;
  title: string;
  meta?: string | null;
  className?: string;
  tone?: 'ink' | 'paper' | 'work';
}) {
  return (
    <div data-anim='label' className={cn('relative mb-4 lg:mb-6', className)}>
      <div
        data-anim='label-text'
        className={cn(
          't-mono flex items-baseline gap-3 pb-3',
          tone === 'paper' ? 'text-ink-mute' : tone === 'work' ? 'w-muted' : 'text-mute',
        )}
      >
        <span className={tone === 'paper' ? 'text-lilac-ink' : tone === 'work' ? 'w-accent' : 'text-lilac'}>
          ({index})
        </span>
        <span>{title}</span>
        {meta ? <span className='ml-auto text-right'>{meta}</span> : null}
      </div>
      <div
        data-anim='label-line'
        aria-hidden='true'
        className={cn(
          'h-px w-full origin-left',
          tone === 'paper' ? 'bg-ink/15' : tone === 'work' ? 'w-line' : 'bg-line',
        )}
      />
    </div>
  );
}
