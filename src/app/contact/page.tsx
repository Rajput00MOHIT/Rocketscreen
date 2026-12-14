import type { Metadata } from 'next';
import React from 'react';
import { DemoHero } from '@/components/demo';
import { ContactForm } from '@/components/contact/ContactForm';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Contact RocketScreens | Sales, Support & Partnerships',
  description:
    'Questions about RocketScreens plans, integrations or your account? Message our Texas-based team or email info@rocketscreens.com. Reply within 1 business day.',
  openGraph: {
    title: 'Contact RocketScreens',
    description: 'Talk to our team about plans, integrations or support.',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <DemoHero
          badgeText="Contact us"
          heading="Talk to the RocketScreens team"
          description="Questions about plans, integrations, hardware or an existing account? Send us a message and we'll reply within one business day. You can also email info@rocketscreens.com."
        >
          <ContactForm />
        </DemoHero>

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
