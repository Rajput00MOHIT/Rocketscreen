import type { Metadata } from 'next';
import React from 'react';
import { Container } from '@/components/ui';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Terms and Conditions | RocketScreens',
  description:
    'The terms that govern use of the RocketScreens digital signage service, including registration, fees, free trial, support and liability.',
  openGraph: {
    title: 'RocketScreens Terms and Conditions',
    description:
      'The terms that govern use of the RocketScreens digital signage service.',
    type: 'website',
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col bg-white" id="main-content">
        <section className="py-16 md:py-24">
          <Container size="md">
            <div className="max-w-3xl mx-auto">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-[#f1f2f4] text-[#171717] mb-5">
                Legal
              </span>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[#171717] mb-6">
                Terms and Conditions
              </h1>
              <p className="text-sm text-[#666673] mb-10">
                RocketScreens Solutions, LLC &middot; Frisco, TX 75033 &middot; Last updated: June 2025
              </p>

              <div className="space-y-8 text-[#4b5563] text-base leading-relaxed">
                <section>
                  <h2 className="text-xl font-semibold text-[#171717] mb-3">
                    1. Acceptance of Terms
                  </h2>
                  <p>
                    By accessing or using the RocketScreens website and digital
                    signage services, you agree to be bound by these Terms and
                    Conditions.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-[#171717] mb-3">
                    2. Use of Service
                  </h2>
                  <p>
                    You are responsible for maintaining the confidentiality of
                    your account credentials and for all content displayed
                    through your RocketScreens channels and connected devices.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-[#171717] mb-3">
                    3. Contact Information
                  </h2>
                  <p>
                    If you have questions regarding these Terms and Conditions,
                    contact RocketScreens Solutions, LLC at{' '}
                    <a
                      href="mailto:info@rocketscreens.com"
                      className="text-[#d91c8a] underline"
                    >
                      info@rocketscreens.com
                    </a>
                    .
                  </p>
                </section>
              </div>
            </div>
          </Container>
        </section>

        <Footer />
      </main>

      <FixedBottomCTA />
    </div>
  );
}
