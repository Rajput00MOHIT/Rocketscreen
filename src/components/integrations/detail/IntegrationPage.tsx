import React from 'react';
import type { IntegrationDetailConfig } from '@/data/integrations';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { FreeTrialBanner } from '@/components/marketing';
import {
  IntegrationHero,
  IntegrationBenefitsFeatures,
  IntegrationSetupVideo,
  IntegrationInfoCards,
  IntegrationVideo,
} from './sections';

export interface IntegrationPageProps {
  integration: IntegrationDetailConfig;
}

/**
 * Reusable Integration Detail Page Template
 *
 * Renders all integration pages from centralized configuration without
 * hardcoding integration-specific copy or assets.
 */
export function IntegrationPage({ integration }: IntegrationPageProps) {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main
        className="flex-1 flex flex-col"
        id="main-content"
        data-integration-slug={integration.slug}
      >
        {/* 1. Integration Hero */}
        <IntegrationHero integration={integration} />

        {/* 2 & 3. Integration Overview / Benefits & Features */}
        <IntegrationBenefitsFeatures integration={integration} />

        {/* 4. Setup Tutorial / Video */}
        <IntegrationSetupVideo integration={integration} />

        {/* 5. Business Apps / Use Cases */}
        <IntegrationInfoCards integration={integration} />

        {/* 6. Free Trial CTA (Reused existing FreeTrialBanner) */}
        <FreeTrialBanner
          trialUrl={integration.cta.buttonHref}
          buttonLabel={integration.cta.buttonLabel}
          durationText={integration.cta.subheading}
          supportingText={integration.cta.note}
        />

        {/* 7. Video Demonstration */}
        <IntegrationVideo integration={integration} />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
