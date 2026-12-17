'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { GrafanaIcon } from '@/components/integrations/ExploreIntegrations/integration-icons';
import tvHeroFrameImg from '@/assets/Integration logo/intigration /power bi/power BI hero.png';
import type { IntegrationDetailConfig } from '@/data/integrations';
import './integration-hero.css';

export interface IntegrationHeroProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationHero({ integration }: IntegrationHeroProps) {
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

  const { hero, logo, name } = integration;

  return (
    <section
      ref={heroRef}
      aria-label={`${name} Integration Hero`}
      data-section-slot="integration-hero"
      className="id-hero-section"
    >
      <div className="id-hero-bg-atmosphere" aria-hidden="true" />

      <Container size="xl">
        <div className="id-hero-content">
          <div className={`id-hero-badge ${isVisible ? 'is-visible' : ''}`}>
            <span>{hero.badge}</span>
          </div>

          <h1 className={`id-hero-heading ${isVisible ? 'is-visible' : ''}`}>
            {hero.headingLines ? (
              <>
                <span className="id-hero-heading-line">
                  {hero.headingLines[0]}
                </span>
                <span className="id-hero-heading-line">
                  {hero.headingLines[1]}
                </span>
              </>
            ) : (
              hero.heading
            )}
          </h1>

          <p className={`id-hero-description ${isVisible ? 'is-visible' : ''}`}>
            {hero.description}
          </p>

          <div className={`id-hero-tv-wrap ${isVisible ? 'is-visible' : ''}`}>
            <Image
              src={tvHeroFrameImg}
              alt={`${name} on RocketScreens widescreen display`}
              priority
              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 900px"
              className="id-hero-tv-img"
            />

            <div
              className="id-hero-screen-logo-slot"
              data-mockup-logo-center={logo.centerInMockup}
            >
              {logo.src ? (
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  sizes="150px"
                  className="id-hero-screen-logo-img"
                />
              ) : logo.iconKey === 'grafana' ? (
                <span className="id-hero-screen-logo-fallback" aria-label={logo.alt}>
                  <GrafanaIcon size={72} />
                </span>
              ) : (
                <span className="id-hero-screen-logo-badge" aria-label={logo.alt}>
                  {name}
                </span>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
