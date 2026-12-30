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
import { getCmsPricingPlans } from '@/lib/cms';

export default async function HomePage() {
  const plans = await getCmsPricingPlans();

  return (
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
      <PricingSection plans={plans} />
      <FAQSection />
      <Footer />
      <FixedBottomCTA />
    </main>
  );
}
