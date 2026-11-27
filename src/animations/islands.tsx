'use client';

import { useRef, type RefObject } from 'react';
import { useAbout } from './useAbout';
import { useCaseStudy } from './useCaseStudy';
import { useContact } from './useContact';
import { useFooter } from './useFooter';
import { useHeroIntro } from './useHeroIntro';
import { useServices } from './useServices';
import { useToolkit } from './useToolkit';
import { useWork } from './useWork';

/**
 * Motion islands: tiny client components dropped into server-rendered sections. Each renders a
 * hidden anchor and runs its section hook against the closest [data-motion] ancestor, so the
 * sections themselves stay Server Components (DESIGN.md §5.0).
 */
function island(useHook: (anchor: RefObject<HTMLElement | null>) => void, name: string) {
  function Island() {
    const ref = useRef<HTMLSpanElement>(null);
    useHook(ref);
    return <span ref={ref} hidden data-island={name} />;
  }
  Island.displayName = `${name}Motion`;
  return Island;
}

export const HeroMotion = island(useHeroIntro, 'Hero');
export const AboutMotion = island(useAbout, 'About');
export const WorkMotion = island(useWork, 'Work');
export const ToolkitMotion = island(useToolkit, 'Toolkit');
export const ServicesMotion = island(useServices, 'Services');
export const ContactMotion = island(useContact, 'Contact');
export const FooterMotion = island(useFooter, 'Footer');
export const CaseMotion = island(useCaseStudy, 'Case');
