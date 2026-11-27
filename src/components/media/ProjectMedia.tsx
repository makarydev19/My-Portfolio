import Image from 'next/image';
import type { Img } from '@/content/types';
import { cn } from '@/lib/cn';

/**
 * next/image with reserved aspect ratio, blur placeholder and data-anim="shot" (DESIGN.md §4.1).
 * Always passes width/height so CLS stays at 0.
 */
export function ProjectMedia({
  image,
  sizes,
  priority,
  eager,
  className,
  anim = 'shot',
}: {
  image: Img;
  sizes: string;
  priority?: boolean;
  eager?: boolean;
  className?: string;
  anim?: string;
}) {
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      sizes={sizes}
      quality={80}
      priority={priority}
      loading={priority ? undefined : eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : eager ? 'low' : undefined}
      placeholder={image.blurDataURL ? 'blur' : 'empty'}
      blurDataURL={image.blurDataURL}
      data-anim={anim}
      className={cn('block size-full object-cover object-top', className)}
    />
  );
}
