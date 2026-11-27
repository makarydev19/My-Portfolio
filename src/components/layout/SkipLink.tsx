export function SkipLink() {
  return (
    <a
      href='#main'
      data-no-smooth
      className='sr-only-focusable fixed top-3 left-3 z-[140] inline-flex min-h-11 items-center rounded-full bg-lilac px-5 text-[15px] font-medium text-ink'
    >
      Skip to content
    </a>
  );
}
