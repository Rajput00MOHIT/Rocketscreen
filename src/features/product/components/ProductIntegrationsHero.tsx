'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroIntegrationsImg from '@/assets/product/app integration/hero image of app and integration.png';
import './product-integrations-hero.css';

export interface ProductIntegrationsHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
}

export function ProductIntegrationsHero({
  badgeText = 'Apps & Integrations',
  headingLine1 = 'Connect Your Apps. Power',
  headingLine2 = 'Your Screens.',
  description = 'Connect, manage, and display your favourite apps and content in one place with RocketScreens.',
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
              alt="RocketScreens central display connected to Asana, YouTube, and Confluence screens"
              priority
              className="pi-hero-showcase-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
