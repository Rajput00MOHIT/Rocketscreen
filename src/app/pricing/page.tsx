import type { Metadata } from 'next';
import React from 'react';
import {
  PricingHero,
  PricingPlans,
  BusinessApps,
  PricingBenefits,
  PricingFAQ,
} from '@/components/pricing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Simple Pricing. Powerful Digital Signage. Find the right plan to manage screens, content, and business apps with RocketScreens.',
};

export default function PricingPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Planned Section Order for Phase 2+:
            1. PricingHero
            2. PricingPlans
            3. BusinessApps
            4. PricingBenefits
            5. PricingFAQ
        */}
        <PricingHero />
        <PricingPlans />
        <BusinessApps />
        <PricingBenefits />
        <PricingFAQ />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}

