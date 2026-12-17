'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { RECIPES_HERO_DATA } from '@/data/recipes';
import './recipes-hero.css';

export function RecipesHero() {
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
      aria-label="Recipes Hero"
      data-section-slot="recipes-hero"
      className="recipes-hero-section"
    >
      <div className="recipes-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="recipes-hero-content">
          <div
            className={`recipes-hero-badge ${isVisible ? 'is-visible' : ''}`}
          >
            <span>{RECIPES_HERO_DATA.badge}</span>
          </div>

          <h1
            className={`recipes-hero-heading ${isVisible ? 'is-visible' : ''}`}
          >
            <span className="recipes-hero-heading-line">
              {RECIPES_HERO_DATA.headingLines[0]}
            </span>
            <span className="recipes-hero-heading-line">
              {RECIPES_HERO_DATA.headingLines[1]}
            </span>
          </h1>

          <p
            className={`recipes-hero-description ${isVisible ? 'is-visible' : ''}`}
          >
            {RECIPES_HERO_DATA.description}
          </p>

          <div
            className={`recipes-hero-showcase ${isVisible ? 'is-visible' : ''}`}
          >
            <Image
              src={RECIPES_HERO_DATA.image}
              alt={RECIPES_HERO_DATA.imageAlt}
              priority
              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 880px"
              className="recipes-hero-showcase-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
