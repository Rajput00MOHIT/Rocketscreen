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
  badgeText = 'Support',
  headingLine1 = 'How can we',
  headingLine2 = 'help?',
  description = 'Search the knowledge base, watch a setup video, or contact our support team.',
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
