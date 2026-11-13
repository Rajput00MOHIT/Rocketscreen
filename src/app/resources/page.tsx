import type { Metadata } from 'next';
import React from 'react';
import {
  ResourcesHero,
  ResourceCategories,
  BlogInsights,
} from '@/components/resources';
import {
  GettingStartedSection,
  BenefitsSection,
  FAQSection,
} from '@/components/marketing';
import { AchieveSpacesSection } from '@/features/solutions';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Resources',
  description:
    'Learn More. Do More with RocketScreens. Explore tips, guides, video tutorials, and articles to set up screens and manage content.',
};

export default function ResourcesPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Section 1: Resources Hero */}
        <ResourcesHero />

        {/* Section 2: Everything You Need to Get Started */}
        <ResourceCategories />

        {/* Section 3: Blog, Ideas, Insights & Inspiration */}
        <BlogInsights />

        {/* Section 4: Get Started in Four Simple Steps */}
        <GettingStartedSection />

        {/* Section 5: Discover the Benefits of RocketScreens */}
        <BenefitsSection />

        {/* Section 6: What Do You Want to Achieve? */}
        <AchieveSpacesSection />

        {/* Section 7 & 8: Everything You Need to Know (FAQ + "Still have question?" CTA) */}
        <FAQSection />

        {/* Global Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}



