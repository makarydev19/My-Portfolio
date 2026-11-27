import { Archivo, Geist, Geist_Mono } from 'next/font/google';

// Variables are named after the font (not --font-display) so the Tailwind @theme tokens
// of those names can reference them without a cycle.
export const display = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' });
export const body = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' });
export const mono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-geist-mono',
  display: 'swap',
  preload: false,
});
