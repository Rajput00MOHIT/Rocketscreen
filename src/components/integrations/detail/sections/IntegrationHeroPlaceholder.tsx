import React from 'react';
import { Container } from '@/components/ui';
import type { IntegrationDetailConfig } from '@/data/integrations';

export interface IntegrationSectionProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationHeroPlaceholder({ integration }: IntegrationSectionProps) {
  return (
    <section
      aria-label={`${integration.name} Hero`}
      data-section-slot="integration-hero"
      className="py-16 md:py-24 bg-white"
    >
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 mb-4">
            {integration.hero.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
            {integration.hero.heading}
          </h1>
          <p className="text-base md:text-lg text-neutral-600 mb-8">
            {integration.hero.description}
          </p>
          <div
            data-mockup-logo-center={integration.logo.centerInMockup}
            data-logo-key={integration.logo.iconKey}
            className="border border-dashed border-neutral-300 rounded-2xl p-10 text-sm text-neutral-500"
          >
            Hero Mockup Slot — Centered {integration.name} Logo ({integration.logo.alt})
          </div>
        </div>
      </Container>
    </section>
  );
}
