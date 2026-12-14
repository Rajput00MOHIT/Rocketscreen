'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroIntegrationsImg from '@/assets/product/app-integration/app-integration-hero.png';
import './product-integrations-hero.css';

export interface ProductIntegrationsHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
}

export function ProductIntegrationsHero({
  badgeText = 'Apps & Integrations',
  headingLine1 = 'Every app you can show on',
  headingLine2 = 'a RocketScreens screen',
  description = 'Search the full list of apps, dashboards, news feeds and content types you can add to a channel — from Salesforce and Power BI to Google Calendar, Slack and live weather. Pro apps are included on the Professional plan and above.',
}: ProductIntegrationsHeroProps) {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={heroRef}
      aria-label="Apps & Integrations Hero"
      className="pi-hero-section"
    >
      <div className="pi-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="pi-hero-content">
          <div className={`pi-hero-badge ${isVisible ? 'is-visible' : ''}`}>
            <span>{badgeText}</span>
          </div>

          <h1 className={`pi-hero-heading ${isVisible ? 'is-visible' : ''}`}>
            <span className="pi-hero-heading-line">{headingLine1}</span>
            <span className="pi-hero-heading-line">{headingLine2}</span>
          </h1>

          <p className={`pi-hero-description ${isVisible ? 'is-visible' : ''}`}>
            {description}
          </p>

          <div className={`pi-hero-showcase ${isVisible ? 'is-visible' : ''}`}>
            <Image
              src={heroIntegrationsImg}
              alt="RocketScreens display connected to Asana, YouTube and Confluence screens"
              priority
              className="pi-hero-showcase-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
