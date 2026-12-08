import React from 'react';
import { Container } from '@/components/ui';
import './support-hero.css';

export interface SupportHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
  className?: string;
}

export function SupportHero({
  badgeText = 'Support Portal',
  headingLine1 = 'Hello, How we can',
  headingLine2 = 'help you?',
  description = 'Search our knowledge base, explore setup guides, or reach out to our support crew.',
  className = '',
}: SupportHeroProps) {
  return (
    <section
      aria-label="Support Portal Hero"
      className={['support-hero-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        <div className="support-hero-content">
          <div className="support-hero-badge" role="status">
            <span>{badgeText}</span>
          </div>

          <h1 className="support-hero-heading">
            <span className="support-hero-heading-line">{headingLine1}</span>{' '}
            <span className="support-hero-heading-line">{headingLine2}</span>
          </h1>

          <p className="support-hero-description">{description}</p>
        </div>
      </Container>
    </section>
  );
}
