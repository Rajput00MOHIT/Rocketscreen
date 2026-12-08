import type { Metadata } from 'next';
import React from 'react';
import {
  SupportHero,
  SupportSearch,
  HelpCategories,
} from '@/components/support';
import { Footer, FixedBottomCTA } from '@/components/layout';
import {
  SUPPORT_CATEGORIES,
  SUPPORT_SUGGESTED_KEYWORDS,
} from '@/data/support/supportCategories';

export const metadata: Metadata = {
  title: 'Support Portal',
  description:
    'Search our knowledge base, explore setup guides, or reach out to our support crew.',
};

export default function SupportPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Section placeholders — visual UI will be implemented step-by-step */}
        <SupportHero />
        <SupportSearch suggestedKeywords={SUPPORT_SUGGESTED_KEYWORDS} />
        <HelpCategories categories={SUPPORT_CATEGORIES} />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared App Download Strip */}
      <FixedBottomCTA />
    </div>
  );
}
