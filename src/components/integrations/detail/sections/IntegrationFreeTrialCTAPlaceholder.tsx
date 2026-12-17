import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui';
import type { IntegrationDetailConfig } from '@/data/integrations';

export interface IntegrationFreeTrialCTAPlaceholderProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationFreeTrialCTAPlaceholder({
  integration,
}: IntegrationFreeTrialCTAPlaceholderProps) {
  return (
    <section
      aria-label={`Start Free Trial with ${integration.name}`}
      data-section-slot="integration-free-trial-cta"
      className="py-14 bg-white"
    >
      <Container size="xl">
        <div className="border border-dashed border-neutral-200 rounded-xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1">
              Section Slot 06 — Free Trial CTA
            </p>
            <h2 className="text-2xl font-bold text-neutral-900">
              {integration.cta.heading}
            </h2>
            <p className="text-sm text-neutral-600">
              {integration.cta.subheading} — {integration.cta.note}
            </p>
          </div>
          <Link
            href={integration.cta.buttonHref}
            className="inline-flex items-center px-5 py-2.5 rounded-full text-sm font-semibold bg-neutral-900 text-white"
          >
            {integration.cta.buttonLabel}
          </Link>
        </div>
      </Container>
    </section>
  );
}
