import React from 'react';
import Image from 'next/image';
import heroIllustrationImg from '@/assets/integration/hero-illustration.png';
import './integration-hero.css';

export interface IntegrationHeroProps {
  /** Optional badge text override (defaults to "Integrations") */
  badgeText?: string;
  /** Optional headline line 1 override (defaults to "Connect Your Apps. Bring") */
  headingLine1?: string;
  /** Optional headline line 2 override (defaults to "Every Screen to Life.") */
  headingLine2?: string;
  /** Optional description copy override */
  description?: string;
  /** Optional additional class name */
  className?: string;
}

export function IntegrationHero({
  badgeText = 'Integrations',
  headingLine1 = 'Put the data from your',
  headingLine2 = 'business apps on every screen',
  description = 'RocketScreens connects to CRM, BI, project, calendar, document and communication tools and shows their dashboards and updates on your TVs — refreshed from the source, alongside your own content.',
  className = '',
}: IntegrationHeroProps) {
  return (
    <section
      aria-label="Integrations Hero"
      className={['integration-hero-section', className].filter(Boolean).join(' ')}
    >
      {/* Soft atmospheric background glow behind the hero illustration */}
      <div className="integration-hero-bg-glow" aria-hidden="true" />

      <div className="integration-hero-content">
        {/* Eyebrow Badge: "Integrations" */}
        <div className="integration-hero-badge" role="status">
          <span>{badgeText}</span>
        </div>

        {/* Large Two-line Headline */}
        <h1 className="integration-hero-heading">
          <span className="integration-hero-heading-line">{headingLine1}</span>{' '}
          <span className="integration-hero-heading-line">{headingLine2}</span>
        </h1>

        {/* Supporting Description */}
        <p className="integration-hero-description">{description}</p>

        {/* 3D Central RocketScreens & Connected Platform Tiles Illustration */}
        <div className="integration-hero-showcase">
          <div className="integration-hero-img-wrapper">
            <Image
              src={heroIllustrationImg}
              alt="RocketScreens Connected Apps 3D illustration featuring central RocketScreens hub connected to laptop, desktop, mobile, tablet, and web displays"
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 860px"
              className="integration-hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
