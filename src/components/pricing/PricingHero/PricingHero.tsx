import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroBannerImg from '@/assets/pricing/hero-banner.png';
import './pricing-hero.css';

export interface PricingHeroProps {
  /** Optional badge text override (defaults to "Explore Pricing") */
  badgeText?: string;
  /** Optional headline line 1 override (defaults to "Simple Pricing. Powerful") */
  headingLine1?: string;
  /** Optional headline line 2 override (defaults to "Digital Signage.") */
  headingLine2?: string;
  /** Optional description copy override */
  description?: string;
  /** Optional additional class name */
  className?: string;
}

export function PricingHero({
  badgeText = 'Pricing',
  headingLine1 = 'Pricing per screen.',
  headingLine2 = 'Start free for 14 days.',
  description = 'Pay for each screen you run. Every plan starts with a 14-day free trial — no credit card required.',
  className = '',
}: PricingHeroProps) {
  return (
    <section
      aria-label="Pricing Hero"
      className={`pricing-hero-section ${className}`.trim()}
    >
      {/* Soft atmospheric background glow behind the hero illustration */}
      <div className="pricing-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="pricing-hero-content">
          {/* Eyebrow Badge: "Explore Pricing" */}
          <div className="pricing-hero-badge" role="status">
            <span>{badgeText}</span>
          </div>

          {/* Large Two-line Headline */}
          <h1 className="pricing-hero-heading">
            <span className="pricing-hero-heading-line">{headingLine1}</span>
            <span className="pricing-hero-heading-line">{headingLine2}</span>
          </h1>

          {/* Supporting Description */}
          <p className="pricing-hero-description">{description}</p>

          {/* 3D Pricing Plans Cards & Discount Tag Illustration */}
          <div className="pricing-hero-showcase">
            <div className="pricing-hero-img-wrapper">
              <Image
                src={heroBannerImg}
                alt="RocketScreens Pricing Plans 3D illustration featuring tiered pricing cards and discount percentage tag"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 860px"
                className="pricing-hero-img"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

