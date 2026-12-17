import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui';
import { FreeTrialBanner } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { CASE_STUDIES_LIST } from '@/data/case-studies';

export const metadata: Metadata = {
  title: 'Customer Case Studies | RocketScreens',
  description:
    'See how organizations like CheckedUp, Dumb Friends League, and TCWGlobal use RocketScreens digital signage to share live dashboards and team updates.',
  openGraph: {
    title: 'Customer Case Studies | RocketScreens',
    description:
      'Explore how real teams use RocketScreens to power workplace and customer-facing screens.',
    type: 'website',
  },
};

export default function CaseStudiesPage() {
  return (
    <div className="flex-1 flex flex-col justify-between bg-white">
      <main className="flex-1 flex flex-col" id="main-content">
        <section
          aria-label="Customer Case Studies"
          className="py-16 md:py-24 bg-white"
        >
          <Container size="xl">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 mb-4">
                Case Studies
              </span>
              <h1 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
                Customer Stories
              </h1>
              <p className="text-base md:text-lg text-neutral-600">
                Learn how teams across IT services, non-profits, and workforce
                management use RocketScreens to connect their screens.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {CASE_STUDIES_LIST.map((study) => (
                <Link
                  key={study.slug}
                  href={`/case-studies/${study.slug}`}
                  className="flex flex-col justify-between p-6 rounded-xl border border-neutral-200 bg-neutral-50 hover:border-neutral-300 transition-colors"
                >
                  <div>
                    <span className="inline-block text-xs font-medium text-[#d91c8b] mb-2">
                      {study.industry} • {study.companySize}
                    </span>
                    <h2 className="text-lg font-bold text-neutral-900 mb-2">
                      {study.companyName}
                    </h2>
                    <p className="text-sm text-neutral-600 mb-4">
                      {study.mainFocus}
                    </p>
                  </div>
                  <span className="text-sm font-semibold text-neutral-900">
                    Read Case Study →
                  </span>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <FreeTrialBanner />
        <Footer />
      </main>
      <FixedBottomCTA />
    </div>
  );
}
