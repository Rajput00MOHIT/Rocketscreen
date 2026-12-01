import React from 'react';
import { DemoRequestForm } from '../DemoRequestForm';
import './demo-hero.css';

export interface DemoHeroProps {
  badgeText?: string;
  heading?: string;
  description?: string;
  className?: string;
}

export function DemoHero({
  badgeText = 'Book a Demo',
  heading = "Let's Connect & Get Started",
  description = 'Book a quick demo to explore how RocketScreens simplifies digital signage and transforms your screens.',
  className = '',
}: DemoHeroProps) {
  return (
    <section
      aria-label="Book a Demo"
      className={['demo-hero-section', className].filter(Boolean).join(' ')}
    >
      {/* Subtle pink/peach ambient glow behind the form */}
      <div className="demo-hero-bg-glow" aria-hidden="true" />

      <div className="demo-hero-container">
        <div className="demo-hero-text-group">
          <div className="demo-hero-badge" role="status">
            <span>{badgeText}</span>
          </div>

          <h1 className="demo-hero-heading">{heading}</h1>

          <p className="demo-hero-description">{description}</p>
        </div>

        {/* Centered Demo Request Form Card */}
        <DemoRequestForm />
      </div>
    </section>
  );
}
