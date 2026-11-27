import { cn } from '@/lib/cn';

/**
 * v1's outline-to-fill heading, rebuilt (DESIGN.md §3.1 / §5.4). The outline copy is decorative;
 * only the filled copy is read. The page renders fully filled; motion clips the fill copy.
 */
export function OutlineHeading({
  text,
  id,
  as: Tag = 'h2',
  className,
}: {
  text: string;
  id?: string;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <Tag id={id} className={cn('oh t-display', className)} data-anim='heading'>
      <span className='oh-fill' data-anim='heading-fill'>
        {text}
      </span>
      <span className='oh-outline' aria-hidden='true'>
        {text}
      </span>
    </Tag>
  );
}
