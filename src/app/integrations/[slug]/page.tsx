import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IntegrationPage } from '@/components/integrations/detail';
import { getAllIntegrationSlugs } from '@/lib/integrations';
import { getCmsIntegrationBySlug } from '@/lib/cms';

interface IntegrationDetailRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllIntegrationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: IntegrationDetailRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const integration = await getCmsIntegrationBySlug(slug);

  if (!integration) {
    return {
      title: 'Integration Not Found | RocketScreens',
    };
  }

  return {
    title: integration.seo.title,
    description: integration.seo.description,
    openGraph: {
      title: integration.seo.title,
      description: integration.seo.description,
      type: 'website',
    },
  };
}

export default async function IntegrationDetailPage({
  params,
}: IntegrationDetailRouteProps) {
  const { slug } = await params;
  const integration = await getCmsIntegrationBySlug(slug);

  if (!integration) {
    notFound();
  }

  return <IntegrationPage integration={integration} />;
}
