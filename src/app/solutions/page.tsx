import type { Metadata } from 'next';
import React from 'react';
import {
  SolutionsHero,
  TeamClearerViewSection,
  AchieveSolutionsSection,
  AchieveSpacesSection,
} from '@/features/solutions';
import { FAQSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Digital Signage Solutions for Sales, IT & Operations | RocketScreens',
  description:
    'Live sales leaderboards, IT status boards, campaign results and operations KPIs on office screens. See how each team uses RocketScreens.',
  openGraph: {
    title: 'What each team can do with RocketScreens',
    description: 'Sales, IT, marketing, operations and support use cases.',
    type: 'website',
  },
};

const SOLUTIONS_FAQ_ITEMS = [
  {
    id: 'departments-manage-screens',
    question: 'Can each department manage its own screens?',
    answer:
      'Yes. Use workspaces and player groups so sales, IT and operations each control their own channels.',
  },
  {
    id: 'what-is-rocketrankings',
    question: 'What is RocketRankings?',
    answer:
      "RocketRankings is RocketScreens' live leaderboard app. It ranks reps by metrics from Salesforce or HubSpot and shows the leaderboard on office screens.",
  },
  {
    id: 'dashboard-access-security',
    question: 'Can I show dashboards without giving viewers access to the source app?',
    answer:
      "Screens display the dashboard you connect; viewers don't log in. For Power BI, RocketScreens states there's no need to share login credentials or public links.",
  },
  {
    id: 'automatic-screen-updates',
    question: 'Do screens update automatically?',
    answer:
      'Yes — app content refreshes from the source and channel changes are pushed to every assigned screen.',
  },
] as const;

export default function SolutionsPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col">
        {/* Section 1: Business Solutions Hero */}
        <SolutionsHero />

        {/* Section 2: Give Every Team a Clearer View */}
        <TeamClearerViewSection />

        {/* Section 3: What Do You Want to Achieve? */}
        <AchieveSolutionsSection />

        {/* Section 4: What Do You Want to Achieve? - Spaces */}
        <AchieveSpacesSection />

        {/* Section 6: Everything You Need to Know (FAQ + "Still have question?" CTA) */}
        <FAQSection items={SOLUTIONS_FAQ_ITEMS} />

        {/* Global Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
