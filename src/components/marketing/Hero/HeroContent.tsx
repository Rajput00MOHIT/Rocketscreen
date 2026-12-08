import React from 'react';
import { FloatingChartElement, FloatingBrowserElement } from './HeroDecorations';
import './hero.css';

export function HeroContent() {
  return (
    <div className="hero-content">
      {/* 1. Eyebrow Badge */}
      <div className="hero-badge-wrapper">
        <span className="hero-eyebrow-badge">
          DIGITAL SIGNAGE, SIMPLIFIED
        </span>
      </div>

      {/* 2. Main Display Headline */}
      <h1 className="hero-title">
        <span>Digital signage software that brings your business</span>
        <span className="hero-title-line2">
          <FloatingChartElement />
          <span>screens to life.</span>
          <FloatingBrowserElement />
        </span>
      </h1>

      {/* 3. Supporting Description Paragraph */}
      <p className="hero-description">
        Connect your applications, dashboards, websites, and other content to
        screens across your organization. Get started quickly with 120+
        integrations, no dedicated signage hardware, and custom solutions built
        around your needs.
      </p>
    </div>
  );
}
