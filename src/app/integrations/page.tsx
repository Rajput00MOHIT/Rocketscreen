import type { Metadata } from 'next';
import React from 'react';
import {
  IntegrationHero,
  IntegrationCategories,
  ExploreIntegrations,
} from '@/components/integrations';
import {
  GettingStartedSection,
  BenefitsSection,
  FAQSection,
} from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Integrations',
  description:
    'Connect Your Apps. Bring Every Screen to Life. Connect business apps to display dashboards, reports, feeds, and updates on any screen.',
};

export default function IntegrationsPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Planned Section Order for Integrations Page:
            1. IntegrationHero
            2. IntegrationCategories (Explore Integrations by Category)
            3. ExploreIntegrations (Search, filter tabs, integration cards)
            4. GettingStartedSection (Get Started in Four Simple Steps - Reused)
            5. BenefitsSection (Discover the Benefits of RocketScreens - Reused)
            6. FAQSection (Everything you need to know + Still have question? CTA - Reused)
            7. Footer (Global shared footer - Reused)
        */}
        <IntegrationHero />
        <IntegrationCategories />
        <ExploreIntegrations />
        <GettingStartedSection />
        <BenefitsSection />
        <FAQSection />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}

