import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyPageTemplate from '@/components/CaseStudyPageTemplate';
import { CASE_STUDIES } from '@/lib/case-studies';
import { createArticleMetadata } from '@/lib/seo-config';

type CaseStudyPageProps = {
  params: Promise<{ 'project-name': string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map(({ slug }) => ({ 'project-name': slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { 'project-name': projectName } = await params;
  const project = CASE_STUDIES.find(({ slug }) => slug === projectName);

  if (!project) {
    return { title: 'Case study not found', robots: { index: false, follow: false } };
  }

  return createArticleMetadata({
    title: project.title,
    metaTitle: project.metaTitle,
    description: project.description,
    path: `/case-studies/${project.slug}`,
  });
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { 'project-name': projectName } = await params;
  const project = CASE_STUDIES.find(({ slug }) => slug === projectName);

  if (!project) {
    notFound();
  }

  return <CaseStudyPageTemplate project={project} />;
}
