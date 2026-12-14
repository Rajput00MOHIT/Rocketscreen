import type { Metadata } from 'next';
import {
  IndustriesHero,
  SmartScreensEverySpace,
} from '@/components/industries';
import { BenefitsSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Digital Signage by Industry: Office, School, Healthcare | RocketScreens',
  description:
    'See how offices, schools, clinics, hotels, churches, retailers and small businesses use RocketScreens to run screens from one account.',
  openGraph: {
    title: 'Digital signage for every kind of space',
    description: 'How different organizations use RocketScreens.',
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
