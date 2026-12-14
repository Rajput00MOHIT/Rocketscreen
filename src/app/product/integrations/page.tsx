import type { Metadata } from 'next';
import {
  ProductIntegrationsHero,
  ProductIntegrationsDirectory,
} from '@/features/product';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Apps & Integrations Directory | RocketScreens Digital Signage',
  description:
    'Search every app you can display with RocketScreens: Salesforce, Power BI, Tableau, Jira, Google, Microsoft 365, Slack, news, weather and more.',
  openGraph: {
    title: 'Every app you can show on RocketScreens',
    description:
      'Search the RocketScreens app directory by name or category.',
    type: 'website',
  },
};

export default function ProductIntegrationsPage() {
  return (
    <main id="main-content" className="product-integrations-page bg-white">
      <ProductIntegrationsHero />
      <ProductIntegrationsDirectory />
      <Footer />
      <FixedBottomCTA />
    </main>
  );
}
