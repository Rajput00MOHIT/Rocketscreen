'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui';
import { ComparisonCard } from './ComparisonCard';
import './problem-solution.css';

export function ProblemSolutionSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    // Support prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Fire once per page load
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Problem versus Solution"
      className="problem-solution-section"
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className={`ps-heading-wrapper ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="ps-heading-title">
            <span className="ps-heading-line">Bring Your Business Information Together</span>
            <span className="ps-heading-line">on One Platform</span>
          </h2>
        </div>

        {/* Side-by-Side Comparison Grid */}
        <div className="ps-comparison-grid">
          {/* Left Card: Problem */}
          <ComparisonCard
            variant="problem"
            badgeLabel="Problem"
            isVisible={isVisible}
            delayMs={120}
            description={
              <>
                Important information is{' '}
                <span className="ps-text-emphasized">
                  spread across different apps, dashboards, websites, and reports.
                </span>{' '}
                Teams waste time switching between tools, searching for updates,
                and trying to stay informed.
              </>
            }
          />

          {/* Right Card: Solution */}
          <ComparisonCard
            variant="solution"
            badgeLabel="Solution"
            isVisible={isVisible}
            delayMs={240}
            description={
              <>
                <span className="ps-text-emphasized">
                  RocketScreens brings
                </span>{' '}
                your business content together on your screens. Display
                dashboards, reports, websites, and updates through 120+
                integrations, with custom features and integrations built around
                your needs.
              </>
            }
          />
        </div>
      </Container>
    </section>
  );
}
