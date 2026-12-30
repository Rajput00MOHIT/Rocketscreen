import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudyTemplate } from '@/components/case-studies';
import { getAllCaseStudySlugs } from '@/data/case-studies';
import { getCmsCaseStudyBySlug } from '@/lib/cms';

interface CaseStudyRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getCmsCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {
      title: 'Case Study Not Found | RocketScreens',
    };
  }

  return {
    title: caseStudy.seo.title,
    description: caseStudy.seo.description,
    openGraph: {
      title: caseStudy.seo.title,
      description: caseStudy.seo.description,
      type: 'article',
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyRouteProps) {
  const { slug } = await params;
  const caseStudy = await getCmsCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyTemplate caseStudy={caseStudy} />;
}
