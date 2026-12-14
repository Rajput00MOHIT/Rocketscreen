import type { Metadata } from 'next';
import { ThreePlayersHero, ThreePlayersShowcase } from '@/features/product';
import { SimplifyManagementSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Digital Signage Players: Fire TV, Desktop & Smart TV | RocketScreens',
  description:
    "Run RocketScreens on an Amazon Fire TV or Android player, a computer, or your smart TV's browser. Compare the three players and pick one per screen.",
  openGraph: {
    title: 'Three ways to power a RocketScreens screen',
    description:
      'Physical, Desktop or WebTV — compare RocketScreens players.',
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
