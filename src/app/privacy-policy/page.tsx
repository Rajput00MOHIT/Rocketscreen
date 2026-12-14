import type { Metadata } from 'next';
import React from 'react';
import { Container } from '@/components/ui';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Privacy Policy | RocketScreens',
  description:
    'How RocketScreens Solutions, LLC collects, uses, shares and protects personal data, and your rights under GDPR and California law.',
  openGraph: {
    title: 'RocketScreens Privacy Policy',
    description:
      'How RocketScreens Solutions, LLC collects, uses, shares and protects personal data.',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </h1>
              <p className="text-sm text-[#666673] mb-10">
                RocketScreens Solutions, LLC &middot; Frisco, TX 75033 &middot; Last updated: April 2025
              </p>

              <div className="space-y-8 text-[#4b5563] text-base leading-relaxed">
                <section>
                  <h2 className="text-xl font-semibold text-[#171717] mb-3">
                    1. Information We Collect
                  </h2>
                  <p>
                    We collect information you provide directly to us, such as
                    when you request a demo, create an account, configure
                    connected screens, or contact our support team at{' '}
                    <a
                      href="mailto:info@rocketscreens.com"
                      className="text-[#d91c8a] underline"
                    >
                      info@rocketscreens.com
                    </a>
                    .
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-[#171717] mb-3">
                    2. How We Use Information
                  </h2>
                  <p>
                    We use collected information to operate, maintain, and
                    improve the RocketScreens platform, deliver requested demos
                    and support, and keep your digital signage workspace secure.
                  </p>
                </section>

                <section>
                  <h2 className="text-xl font-semibold text-[#171717] mb-3">
                    3. Data Security &amp; Contact
                  </h2>
                  <p>
                    We apply industry-standard technical and organizational
                    safeguards to protect your data. For privacy inquiries,
                    please contact{' '}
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
