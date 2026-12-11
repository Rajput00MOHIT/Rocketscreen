import type { Metadata } from 'next';
import {
  ProductIntegrationsHero,
  ProductIntegrationsDirectory,
} from '@/features/product';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Apps & Integrations | RocketScreens Digital Signage',
  description:
    'Connect, manage, and display your favourite apps and content in one place with RocketScreens.',
  openGraph: {
    title: 'Apps & Integrations | RocketScreens Digital Signage',
    description:
      'Connect, manage, and display your favourite apps and content in one place with RocketScreens.',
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
