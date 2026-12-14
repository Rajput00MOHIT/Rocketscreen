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
import { LoginModal } from '@/components/auth';

export const metadata: Metadata = {
  title: 'Sign In | RocketScreens',
  description:
    'Sign in to RocketScreens to manage your digital signage screens, channels, players and connected apps.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function LoginPage() {
  return (
    <div className="relative min-h-screen">
      {/* Underlying Page Canvas (Matches user reference screenshot with blurred hero and content) */}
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

      {/* Centered Modal Overlay */}
      <LoginModal />
    </div>
  );
}
