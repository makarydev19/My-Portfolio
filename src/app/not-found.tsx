import type { Metadata } from 'next';
import { Bracket } from '@/components/ui/Bracket';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = { title: 'Page not found' };

/** 404 (DESIGN.md §3.4). */
export default function NotFound() {
  return (
    <section aria-labelledby='nf-title' className='grid-site min-h-[100svh] content-center py-32'>
      <p className='t-mono col-span-full text-mute'>Error 404</p>
      <h1 id='nf-title' tabIndex={-1} className='t-mega col-span-full mt-6 flex items-center gap-[0.15em] outline-none'>
        <Bracket side='open' className='h-[0.7em] w-auto text-lilac' />
        <span>404</span>
        <Bracket side='close' className='h-[0.7em] w-auto text-lilac' />
        <span className='sr-only'>, page not found</span>
      </h1>
      <p className='t-body-l col-span-full mt-8 text-mute'>This page isn&apos;t between the brackets.</p>
      <div className='col-span-full mt-10'>
        <Button href='/' label='Home' size='l'>
          Back home
        </Button>
      </div>
    </section>
  );
}
