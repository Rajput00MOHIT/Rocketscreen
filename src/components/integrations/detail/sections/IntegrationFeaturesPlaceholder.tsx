import React from 'react';
import { Container } from '@/components/ui';
import type { IntegrationDetailConfig } from '@/data/integrations';

export interface IntegrationFeaturesPlaceholderProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationFeaturesPlaceholder({
  integration,
}: IntegrationFeaturesPlaceholderProps) {
  return (
    <section
      aria-label={`${integration.name} Features`}
      data-section-slot="integration-features"
      className="py-14 bg-white"
    >
      <Container size="xl">
        <div className="border border-dashed border-neutral-200 rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            Section Slot 03 — Features
          </p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">
            {integration.features.heading}
          </h2>
          <p className="text-sm text-neutral-600 mb-4">
            {integration.features.description}
          </p>
          <ul className="flex flex-wrap gap-2 text-xs text-neutral-700">
            {integration.features.items.map((item) => {
              const label = typeof item === 'string' ? item : item.label;
              return (
                <li key={label} className="px-3 py-1 rounded-md bg-neutral-100">
                  {label}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
