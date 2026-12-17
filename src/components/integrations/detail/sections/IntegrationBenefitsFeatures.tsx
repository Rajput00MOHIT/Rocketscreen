import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import type {
  IntegrationDetailConfig,
  IntegrationFeatureChip,
} from '@/data/integrations';
import { IntegrationFeatureIcon } from './IntegrationFeatureIcons';
import './integration-benefits-features.css';

export interface IntegrationBenefitsFeaturesProps {
  integration: IntegrationDetailConfig;
}

function normalizeChip(
  item: string | IntegrationFeatureChip
): IntegrationFeatureChip {
  return typeof item === 'string' ? { label: item, iconKey: 'default' } : item;
}

function HeadingLines({
  heading,
  lines,
}: {
  heading: string;
  lines?: readonly [string, string];
}) {
  if (!lines) {
    return <>{heading}</>;
  }
  return (
    <>
      <span className="id-bf-heading-line">{lines[0]}</span>
      <span className="id-bf-heading-line">{lines[1]}</span>
    </>
  );
}

export function IntegrationBenefitsFeatures({
  integration,
}: IntegrationBenefitsFeaturesProps) {
  const { overview, features, name } = integration;
  const overviewChips = overview.highlights.map(normalizeChip);
  const featureChips = features.items.map(normalizeChip);

  return (
    <section
      aria-label={`${name} Benefits and Features`}
      data-section-slot="integration-benefits-features"
      className="id-bf-section"
    >
      <Container size="xl">
        <div className="id-bf-inner">
          <header className="id-bf-header">
            <h2 className="id-bf-section-heading">
              <HeadingLines
                heading={overview.sectionHeading}
                lines={overview.sectionHeadingLines}
              />
            </h2>
          </header>

          <div className="id-bf-rows">
            {/* Row 1: Text Left, Image Right */}
            <div className="id-bf-row">
              <div className="id-bf-text-col">
                <h3 className="id-bf-row-heading">
                  <HeadingLines
                    heading={overview.heading}
                    lines={overview.headingLines}
                  />
                </h3>
                <p className="id-bf-row-description">{overview.description}</p>

                <ul className="id-bf-chips-grid">
                  {overviewChips.map((chip) => (
                    <li key={chip.label} className="id-bf-chip">
                      <IntegrationFeatureIcon iconKey={chip.iconKey} />
                      <span>{chip.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="id-bf-media-col">
                <div className="id-bf-image-card">
                  {overview.image ? (
                    <Image
                      src={overview.image.src}
                      alt={overview.image.alt}
                      sizes="(max-width: 767px) 92vw, 520px"
                      className="id-bf-image"
                    />
                  ) : (
                    <span className="id-bf-image-placeholder">
                      {name} Overview Display
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Row 2: Image Left, Text Right */}
            <div className="id-bf-row id-bf-row--reversed">
              <div className="id-bf-text-col">
                <h3 className="id-bf-row-heading">
                  <HeadingLines
                    heading={features.heading}
                    lines={features.headingLines}
                  />
                </h3>
                <p className="id-bf-row-description">{features.description}</p>

                <ul className="id-bf-chips-grid">
                  {featureChips.map((chip) => (
                    <li key={chip.label} className="id-bf-chip">
                      <IntegrationFeatureIcon iconKey={chip.iconKey} />
                      <span>{chip.label}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="id-bf-media-col">
                <div className="id-bf-image-card">
                  {features.image ? (
                    <Image
                      src={features.image.src}
                      alt={features.image.alt}
                      sizes="(max-width: 767px) 92vw, 520px"
                      className="id-bf-image"
                    />
                  ) : (
                    <span className="id-bf-image-placeholder">
                      {name} Features Display
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
