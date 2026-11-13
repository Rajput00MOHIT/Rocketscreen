import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroBannerImg from '@/assets/resources/images/hero bnner.png';
import './resources-hero.css';

export interface ResourcesHeroProps {
  /** Optional badge text override (defaults to "Explore Resources") */
  badgeText?: string;
  /** Optional headline line 1 override (defaults to "Learn More. Do More") */
  headingLine1?: string;
  /** Optional headline line 2 override (defaults to "with RocketScreens.") */
  headingLine2?: string;
  /** Optional description copy override */
  description?: string;
}

export function ResourcesHero({
  badgeText = 'Explore Resources',
  headingLine1 = 'Learn More. Do More',
  headingLine2 = 'with RocketScreens.',
  description = 'Explore tips and guides to set up screens and manage content.',
}: ResourcesHeroProps) {
  return (
    <section
      aria-label="Resources Hero"
      className="resources-hero-section"
    >
      {/* Soft atmospheric background glow */}
      <div className="resources-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="resources-hero-content">
          {/* Eyebrow Badge: "Explore Resources" */}
          <div className="resources-hero-badge" role="status">
            <span>{badgeText}</span>
          </div>

          {/* Large Two-line Headline */}
          <h1 className="resources-hero-heading">
            <span className="resources-hero-heading-line">{headingLine1}</span>
            <span className="resources-hero-heading-line">{headingLine2}</span>
          </h1>

          {/* Supporting Description */}
          <p className="resources-hero-description">{description}</p>

          {/* Central Connected Displays & Video Laptop Illustration */}
          <div className="resources-hero-showcase">
            <div className="resources-hero-img-wrapper">
              <Image
                src={heroBannerImg}
                alt="RocketScreens video tutorials, content guides, and connected displays"
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1020px"
                className="resources-hero-img"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

