import type { Metadata } from 'next';
import React from 'react';
import { FAQSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'FAQs',
  description:
    'Frequently asked questions about RocketScreens digital signage, apps, pricing, and setup.',
};

export default function FAQPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <FAQSection />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
