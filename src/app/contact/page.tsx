import type { Metadata } from 'next';
import React from 'react';
import { DemoHero } from '@/components/demo';
import { ContactForm } from '@/components/contact/ContactForm';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with the RocketScreens team for product questions, enterprise plans, or support.',
};

export default function ContactPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <DemoHero
          badgeText="Contact Us"
          heading="Get in Touch with RocketScreens"
          description="Have questions about digital signage, integrations, or enterprise plans? Reach out to our team and we'll get right back to you."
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
