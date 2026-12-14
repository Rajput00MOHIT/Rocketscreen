'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import industriesHeroImg from '@/assets/product/industries/industries-hero.png';
import './industries-hero.css';

export interface IndustriesHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
}

export function IndustriesHero({
  badgeText = 'Industries',
  headingLine1 = 'Digital signage for offices,',
  headingLine2 = 'campuses, clinics, venues and shops',
  description = "The same RocketScreens account can run a sales dashboard in an office, a schedule board on a campus and a welcome screen in a lobby. Here's how different organizations use it.",
}: IndustriesHeroProps) {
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
      aria-label="Industries Hero"
      className="ind-hero-section"
    >
      <div className="ind-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="ind-hero-content">
          <div className={`ind-hero-badge ${isVisible ? 'is-visible' : ''}`}>
            <span>{badgeText}</span>
          </div>

          <h1 className={`ind-hero-heading ${isVisible ? 'is-visible' : ''}`}>
            <span className="ind-hero-heading-line">{headingLine1}</span>
            <span className="ind-hero-heading-line">{headingLine2}</span>
          </h1>

          <p className={`ind-hero-description ${isVisible ? 'is-visible' : ''}`}>
            {description}
          </p>

          <div className={`ind-hero-showcase ${isVisible ? 'is-visible' : ''}`}>
            <Image
              src={industriesHeroImg}
              alt="RocketScreens platform connected to screens in an office, a store, a warehouse and a clinic"
              priority
              className="ind-hero-showcase-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
