import type { Metadata } from 'next';
import { ThreePlayersHero, ThreePlayersShowcase } from '@/features/product';
import { SimplifyManagementSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Three Players | RocketScreens Digital Signage',
  description:
    'One platform, three ways to power your screens. Choose between Physical Player, Desktop Player, and WebTV Player to display and manage content effortlessly.',
  openGraph: {
    title: 'Three Players | RocketScreens Digital Signage',
    description:
      'Choose the right player for your setup: Physical Player, Desktop Player, or WebTV Player.',
    type: 'website',
  },
};

export default function ThreePlayersPage() {
  return (
    <main id="main-content" className="three-players-page bg-white">
      {/* Section 01: Hero */}
      <ThreePlayersHero />

      {/* Section 02: App Download Strip (shared sticky/bottom CTA) */}
      {/* Sections 03-06: Introduction & Physical / Desktop / WebTV Players */}
      <ThreePlayersShowcase />

      {/* Section 07: Final CTA */}
      <SimplifyManagementSection />

      {/* Section 08: Global Footer */}
      <Footer />

      {/* App Download Strip */}
      <FixedBottomCTA />
    </main>
  );
}
