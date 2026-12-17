import React from 'react';
import { Container } from '@/components/ui';
import type { IntegrationDetailConfig } from '@/data/integrations';

export interface IntegrationUseCasesPlaceholderProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationUseCasesPlaceholder({
  integration,
}: IntegrationUseCasesPlaceholderProps) {
  return (
    <section
      aria-label={`${integration.name} Requirements and Use Cases`}
      data-section-slot="integration-use-cases"
      className="py-14 bg-white"
    >
      <Container size="xl">
        <div className="border border-dashed border-neutral-200 rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            Section Slot 05 — Business Apps / Use Cases
          </p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-4">
            {integration.businessApps.heading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-neutral-700">
            <div className="p-4 rounded-lg bg-neutral-50">
              <strong className="block mb-1">Requirements</strong>
              {integration.businessApps.requirements.join(', ')}
            </div>
            <div className="p-4 rounded-lg bg-neutral-50">
              <strong className="block mb-1">Accessibility</strong>
              {integration.businessApps.accessibility.join(', ')}
            </div>
            <div className="p-4 rounded-lg bg-neutral-50">
              <strong className="block mb-1">Use Cases</strong>
              {integration.businessApps.useCases.join(', ')}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
