import type { Metadata } from 'next';
import React from 'react';
import {
  PricingHero,
  PricingPlans,
  BusinessApps,
  PricingFAQ,
} from '@/components/pricing';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { getCmsPricingPlans } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'RocketScreens Pricing: Digital Signage from $10 per Screen',
  description:
    'Standard from $10 and Professional from $20 per screen per month (billed annually). Enterprise with SSO and API access. 14-day free trial, no card.',
  openGraph: {
    title: 'RocketScreens pricing',
    description: 'Per-screen plans with a 14-day free trial.',
    type: 'website',
  },
};

export default async function PricingPage() {
  const plans = await getCmsPricingPlans();

  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Planned Section Order for Phase 2+:
            1. PricingHero
            2. PricingPlans
            3. BusinessApps
            4. PricingFAQ
        */}
        <PricingHero />
        <PricingPlans plans={plans} />
        <BusinessApps />
        <PricingFAQ />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}

