import type { Metadata } from 'next';
import React from 'react';
import { DemoHero } from '@/components/demo';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Book a Demo',
  description:
    'Book a quick demo to explore how RocketScreens simplifies digital signage and transforms your screens.',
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
