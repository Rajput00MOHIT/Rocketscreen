import type { Metadata } from 'next';
import { ThreePlayersHero, ThreePlayersShowcase } from '@/features/product';
import { SimplifyManagementSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Players | RocketScreens Digital Signage',
  description:
    'One platform, three ways to power your screens. Choose the right player for your setup and easily display, manage, and update content across your screens.',
  openGraph: {
    title: 'Players | RocketScreens Digital Signage',
    description:
      'Choose the right player for your setup and easily display, manage, and update content across your screens.',
    type: 'website',
  },
};

export default function PlayersPage() {
  return (
    <main id="main-content" className="players-page bg-white">
      <ThreePlayersHero />
      <ThreePlayersShowcase />
      <SimplifyManagementSection />
      <Footer />
      <FixedBottomCTA />
    </main>
  );
}
