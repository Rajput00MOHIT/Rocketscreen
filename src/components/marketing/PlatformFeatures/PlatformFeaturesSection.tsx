'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui';
import { FeatureList, PlatformFeatureItemData } from './FeatureList';
import { PlatformVisual, PlatformFeatureId } from './PlatformVisual';
import './platform-features.css';

const PLATFORM_FEATURES: readonly PlatformFeatureItemData[] = [
  {
    id: 'integrations',
    title: 'Integrations',
    description:
      'Connect applications such as Salesforce, Power BI, Microsoft 365, Google Workspace, and more to bring your business data and information into RocketScreens.',
  },
  {
    id: 'content',
    title: 'Content',
    description:
      'Upload, organize, and manage images, PDFs, presentations, videos, and other content you want to display on your screens.',
  },
  {
    id: 'channels',
    title: 'Channels',
    description:
      'Combine multiple apps and content items into channels to create playlists for your screens.',
  },
  {
    id: 'players',
    title: 'Players',
    description:
      'Connect your screens through players, assign channels, and manage your digital signage devices from one centralized platform.',
  },
  {
    id: 'scheduling',
    title: 'Scheduling',
    description:
      'Schedule channels and content to appear on your screens at specific times and days.',
  },
] as const;

export function PlatformFeaturesSection() {
  const [activeFeatureId, setActiveFeatureId] = useState<PlatformFeatureId>('integrations');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Trigger once per page load
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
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
      aria-label="A Complete Platform for Digital Signage"
      className="platform-features-section"
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className={`pf-heading-wrapper ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="pf-heading-title">
            <span className="pf-heading-line">A Complete Platform for</span>
            <span className="pf-heading-line">Digital Signage</span>
          </h2>
        </div>

        {/* 2-Column Composition */}
        <div className={`pf-layout-container ${isVisible ? 'is-visible' : ''}`}>
          {/* Left Column: Interactive Feature List */}
          <FeatureList
            features={PLATFORM_FEATURES}
            activeId={activeFeatureId}
            onSelect={setActiveFeatureId}
          />

          {/* Right Column: Illustration Panel */}
          <div
            className="pf-visual-col"
            role="tabpanel"
            id={`pf-panel-${activeFeatureId}`}
            aria-labelledby={`pf-tab-${activeFeatureId}`}
          >
            <div className="pf-visual-card">
              <PlatformVisual featureId={activeFeatureId} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
