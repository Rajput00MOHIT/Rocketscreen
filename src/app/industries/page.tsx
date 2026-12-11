import type { Metadata } from 'next';
import {
  IndustriesHero,
  SmartScreensEverySpace,
} from '@/components/industries';
import { BenefitsSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Industries | RocketScreens Digital Signage',
  description:
    'One platform. Every industry. Simplify communication and engage every audience with smarter digital signage.',
  openGraph: {
    title: 'Industries | RocketScreens Digital Signage',
    description:
      'Simplify communication and engage every audience with smarter digital signage.',
    type: 'website',
  },
};

export default function IndustriesPage() {
  return (
    <main id="main-content" className="industries-page bg-white">
      <IndustriesHero />
      <SmartScreensEverySpace />
      <BenefitsSection />
      <Footer />
      <FixedBottomCTA />
    </main>
  );
}
