import React from 'react';
import { Container } from '@/components/ui';
import type { IntegrationDetailConfig } from '@/data/integrations';

export interface IntegrationSetupVideoPlaceholderProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationSetupVideoPlaceholder({
  integration,
}: IntegrationSetupVideoPlaceholderProps) {
  return (
    <section
      aria-label={`${integration.name} Setup Tutorial`}
      data-section-slot="integration-setup-video"
      className="py-14 bg-white"
    >
      <Container size="xl">
        <div className="border border-dashed border-neutral-200 rounded-xl p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            Section Slot 04 — Setup Tutorial / Video ({integration.setupVideo.durationLabel})
          </p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">
            {integration.setupVideo.heading}
          </h2>
          <p className="text-sm text-neutral-600">
            {integration.setupVideo.description}
          </p>
        </div>
      </Container>
    </section>
  );
}
