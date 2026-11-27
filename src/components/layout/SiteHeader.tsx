'use client';

import { m } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { TransitionLink } from '@/animations/TransitionLink';
import { useHeader } from '@/animations/useHeader';
import { site } from '@/content/site';
import { SPRING } from '@/lib/motion';
import { Logo } from './Logo';
import { MenuIcon, MobileMenu } from './MobileMenu';

/** Home anchors stay plain hash links on "/", and become transition links elsewhere. */
export function NavHref({
  href,
  label,
  className,
  children,
  onClick,
  ...rest
}: {
  href: string;
  label: string;
  className?: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>) {
  const pathname = usePathname();
  if (pathname === '/' && href.startsWith('#')) {
    return (
      <a href={href} className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <TransitionLink href={href.startsWith('#') ? `/${href}` : href} label={label} className={className} onClick={onClick} {...rest}>
      {children}
    </TransitionLink>
  );
}

/**
 * Fixed header (DESIGN.md §3.1). Owns the single `menuOpen` state for <MobileMenu>.
 * The hide/show transform lives on the inner wrapper, never on <header> itself.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const active = useHeader(headerRef, innerRef, open, pathname);

  // Close on route change (state adjusted during render, React's "reset on prop change").
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  return (
    <header ref={headerRef} id='site-header' className='site-header fixed inset-x-0 top-0 z-[90]' data-solid={pathname === '/' ? 'false' : 'true'}>
      <div ref={innerRef} className='site-header-bar'>
        <div className='grid-site h-(--header-h) items-center'>
          <div className='col-span-2 md:col-span-3'>
            {pathname === '/' ? (
              <a href='#top' className='inline-flex min-h-11 items-center' aria-label='MAKEND, home'>
                <Logo priority height={20} className='max-lg:!h-[18px] max-lg:!w-auto' />
              </a>
            ) : (
              <TransitionLink href='/' label='Home' className='inline-flex min-h-11 items-center' aria-label='MAKEND, home'>
                <Logo priority height={20} className='max-lg:!h-[18px] max-lg:!w-auto' />
              </TransitionLink>
            )}
          </div>

          <nav aria-label='Primary' className='hidden lg:col-span-5 lg:col-start-5 lg:flex lg:justify-center'>
            <ul className='flex items-center gap-8'>
              {site.nav.map(item => {
                const id = item.href.slice(1);
                const isActive = pathname === '/' && active === id;
                return (
                  <li key={item.href}>
                    <NavHref
                      href={item.href}
                      label={item.label}
                      aria-current={isActive ? 'true' : undefined}
                      className='relative inline-flex min-h-11 items-center text-[15px] font-medium text-bone'
                    >
                      <span className='link-u' data-active={isActive}>
                        {item.label}
                      </span>
                      {isActive ? (
                        <m.span
                          layoutId='nav-dot'
                          transition={SPRING}
                          aria-hidden='true'
                          className='absolute bottom-0.5 left-1/2 -ml-0.5 block size-1 rounded-full bg-lilac'
                        />
                      ) : null}
                    </NavHref>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className='col-span-2 col-start-3 flex items-center justify-end gap-6 md:col-span-3 md:col-start-6 lg:col-span-3 lg:col-start-10'>
            <span className='t-mono hidden whitespace-nowrap text-mute min-[1200px]:inline'>
              Makary Yasser — Front-end
            </span>
            <NavHref
              href='#contact'
              label='Contact'
              data-magnetic=''
              className='hidden h-11 items-center rounded-full bg-lilac px-5 text-[15px] font-medium whitespace-nowrap text-ink lg:inline-flex'
            >
              <span data-magnetic-label='' className='inline-block'>
                Let&apos;s talk
              </span>
            </NavHref>
            <button
              ref={triggerRef}
              type='button'
              aria-expanded={open}
              aria-controls='mobile-menu'
              onClick={() => setOpen(o => !o)}
              className='-mr-3 inline-flex h-12 min-w-12 touch-manipulation px-3 items-center justify-center gap-2.5 text-[15px] font-medium text-bone lg:hidden'
            >
              <span>Menu</span>
              <MenuIcon open={false} />
            </button>
          </div>
        </div>
      </div>
      <MobileMenu open={open} onClose={close} pathname={pathname} />
    </header>
  );
}
