import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudy } from '@/components/case/CaseStudy';
import { getNext, getProject, projects } from '@/content/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title} · Case study`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: {
      type: 'article',
      title: `${title} · Makary Yasser`,
      description: p.summary,
      url: `/work/${p.slug}`,
      images: [{ url: p.media.desktop.src, width: p.media.desktop.width, height: p.media.desktop.height, alt: p.media.desktop.alt }],
    },
    twitter: { card: 'summary_large_image', title: `${title} · Makary Yasser`, description: p.summary, images: [p.media.desktop.src] },
  };
}

export default async function CasePage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <CaseStudy project={project} next={getNext(project.slug)} />;
}
