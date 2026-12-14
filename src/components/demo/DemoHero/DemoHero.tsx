import React from 'react';
import { DemoRequestForm } from '../DemoRequestForm';
import './demo-hero.css';

export interface DemoHeroProps {
  badgeText?: string;
  heading?: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
}

export function DemoHero({
  badgeText = 'Book a demo',
  heading = 'See RocketScreens with your own apps and screens',
  description = 'In a 20-minute live demo, a RocketScreens specialist shows how your dashboards, announcements and players would work, and answers setup and pricing questions.',
  className = '',
  children,
}: DemoHeroProps) {
  return (
    <section
      aria-label={badgeText}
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

        {/* Centered Form Card */}
        {children ?? <DemoRequestForm />}
      </div>
    </section>
  );
}
