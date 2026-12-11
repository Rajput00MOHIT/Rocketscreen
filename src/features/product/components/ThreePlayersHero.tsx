'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroPlayersImg from '@/assets/product/support-portal-product-hero.png';
import './three-players-hero.css';

export interface ThreePlayersHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
}

export function ThreePlayersHero({
  badgeText = 'Support Portal',
  headingLine1 = 'One Platform. Three Ways',
  headingLine2 = 'to Power Your Screens.',
  description = 'Choose the right player for your setup and easily display, manage, and update content across your screens.',
}: ThreePlayersHeroProps) {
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
      aria-label="RocketScreens Players Hero"
      className="tp-hero-section"
    >
      <div className="tp-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="tp-hero-content">
          <div className={`tp-hero-badge ${isVisible ? 'is-visible' : ''}`}>
            <span>{badgeText}</span>
          </div>

          <h1 className={`tp-hero-heading ${isVisible ? 'is-visible' : ''}`}>
            <span className="tp-hero-heading-line">{headingLine1}</span>
            <span className="tp-hero-heading-line">{headingLine2}</span>
          </h1>

          <p className={`tp-hero-description ${isVisible ? 'is-visible' : ''}`}>
            {description}
          </p>

          <div className={`tp-hero-showcase ${isVisible ? 'is-visible' : ''}`}>
            <Image
              src={heroPlayersImg}
              alt="RocketScreens desktop display, flat-screen TV, compact media player, and remote control"
              priority
              className="tp-hero-showcase-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
