import type { Metadata } from 'next';
import React from 'react';
import {
  Hero,
  StatsIntegrationsSection,
  ProblemSolutionSection,
  GettingStartedSection,
  FreeTrialBanner,
  BenefitsSection,
  PlatformFeaturesSection,
  PlayerTypesSection,
  TestimonialsSection,
  PricingSection,
  FAQSection,
} from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { FreeTrialModal } from '@/components/auth';

export const metadata: Metadata = {
  title: 'Start Free Trial | RocketScreens',
  description:
    'Start your 14-day free trial of RocketScreens digital signage. No credit card required.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function FreeTrialPage() {
  return (
    <div className="relative min-h-screen">
      <div
        className="flex-1 flex flex-col pointer-events-none select-none filter blur-[8px] opacity-70"
        aria-hidden="true"
      >
        <main className="flex-1 flex flex-col">
          <Hero />
          <StatsIntegrationsSection />
          <ProblemSolutionSection />
          <GettingStartedSection />
          <FreeTrialBanner />
          <BenefitsSection />
          <PlatformFeaturesSection />
          <PlayerTypesSection />
          <TestimonialsSection />
          <PricingSection />
          <FAQSection />
          <Footer />
          <FixedBottomCTA />
        </main>
      </div>

      <FreeTrialModal />
    </div>
  );
}
