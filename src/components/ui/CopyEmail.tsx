'use client';

import { AnimatePresence, m } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Check } from '@/components/icons/arrows';
import { bezier } from '@/lib/motion';

const EASE = bezier('outQuart');

async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers without async clipboard permission.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

/** v1's click-to-copy, as its own button so the address stays a mailto: link (DESIGN.md §3.2.6). */
export function CopyEmail({ email, announce }: { email: string; announce: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async () => {
    if (!(await copy(email))) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button
        type='button'
        onClick={onClick}
        className='inline-flex h-11 min-w-[112px] items-center justify-center overflow-hidden rounded-full border border-ink/25 px-5 text-[15px] font-medium text-ink transition-colors duration-150 hover:border-ink'
      >
        <span className='sr-only'>Copy email address</span>
        <span aria-hidden='true' className='relative block h-[1.4em] overflow-hidden'>
          <AnimatePresence mode='popLayout' initial={false}>
            <m.span
              key={copied ? 'copied' : 'copy'}
              className='flex items-center gap-1.5'
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              {copied ? (
                <>
                  Copied <Check />
                </>
              ) : (
                'Copy'
              )}
            </m.span>
          </AnimatePresence>
        </span>
      </button>
      <span aria-live='polite' className='sr-only'>
        {copied ? announce : ''}
      </span>
    </>
  );
}
