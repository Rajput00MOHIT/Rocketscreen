import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroLaptopImg from '@/assets/about us/hero image.png';
import './about-hero.css';

export interface AboutHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
  className?: string;
}

export function AboutHero({
  badgeText = 'About us',
  headingLine1 = 'Making Every Screen',
  headingLine2 = 'More Meaningful.',
  description = 'We believe screens can do more than display content. They can connect people, simplify communication, bring important information into view, and turn everyday displays into meaningful experiences.',
  className = '',
}: AboutHeroProps) {
  return (
    <section
      aria-label="About Us Hero"
      className={['about-hero-section', className].filter(Boolean).join(' ')}
    >
      {/* Subtle pink/peach ambient glow behind the lower portion of the laptop */}
      <div className="about-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="about-hero-content">
          {/* Eyebrow Badge: "About us" */}
          <div className="about-hero-badge" role="status">
            <span>{badgeText}</span>
          </div>

          {/* Large Two-Line Headline */}
          <h1 className="about-hero-heading">
            <span className="about-hero-heading-line">{headingLine1}</span>{' '}
            <span className="about-hero-heading-line">{headingLine2}</span>
          </h1>

          {/* Supporting Description */}
          <p className="about-hero-description">{description}</p>

          {/* Laptop Dashboard Mockup */}
          <div className="about-hero-showcase">
            <Image
              src={heroLaptopImg}
              alt="RocketScreens analytics and screen management dashboard displayed on a laptop"
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 920px"
              className="about-hero-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
