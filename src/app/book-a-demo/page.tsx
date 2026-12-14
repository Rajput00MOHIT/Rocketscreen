import type { Metadata } from 'next';
import React from 'react';
import { DemoHero } from '@/components/demo';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Book a RocketScreens Demo | 20-Minute Live Walkthrough',
  description:
    'See your dashboards and announcements on screen in a 20-minute live RocketScreens demo. Get answers on players, integrations and pricing.',
  openGraph: {
    title: 'Book a RocketScreens demo',
    description: 'A 20-minute live walkthrough with your apps and screens.',
    type: 'website',
  },
};

export default function BookADemoPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <DemoHero />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
