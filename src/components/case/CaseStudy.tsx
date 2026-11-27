import { CaseMotion } from '@/animations/islands';
import type { Project } from '@/content/types';
import { withLang } from '@/lib/text';
import { CaseHero } from './CaseHero';
import { CaseLinks, MobileShowcase, MotionHighlights, NextProject, PaletteStrip, StackList } from './CaseParts';
import { CaseSection } from './CaseSection';
import { ScrollThrough } from './ScrollThrough';

/** One template for all four case studies (DESIGN.md §3.3). */
export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  return (
    <article data-motion='case' aria-labelledby='case-title'>
      <CaseMotion />
      <CaseHero project={project} />
      <div className='flex flex-col gap-20 py-20 lg:gap-32 lg:py-32'>
        <CaseSection label='Overview' wide>
          <p data-anim='cs-lines' className='t-lead text-bone'>
            {withLang(project.intro)}
          </p>
        </CaseSection>
        <div className='flex flex-col gap-12 lg:gap-16'>
          <CaseSection label='Challenge'>
            <p data-anim='cs-fade' className='t-body-l measure text-mute'>
              {project.challenge}
            </p>
          </CaseSection>
          <CaseSection label='Approach'>
            <p data-anim='cs-fade' className='t-body-l measure text-mute'>
              {project.approach}
            </p>
          </CaseSection>
        </div>
        <ScrollThrough project={project} />
        <MobileShowcase project={project} />
        <MotionHighlights project={project} />
        <PaletteStrip project={project} />
        <StackList project={project} />
        <CaseLinks project={project} />
      </div>
      <NextProject next={next} />
    </article>
  );
}
