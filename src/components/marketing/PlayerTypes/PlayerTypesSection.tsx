'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui';
import {
  PlayerConnectionDiagram,
  PlayerTypeId,
} from './PlayerConnectionDiagram';
import { PlayerPreviewPanel } from './PlayerPreviewPanel';
import './player-types.css';

export interface PlayerTypeItemData {
  id: PlayerTypeId;
  title: string;
  description: string;
}

const PLAYER_TYPES: readonly PlayerTypeItemData[] = [
  {
    id: 'android',
    title: 'Physical Player',
    description:
      'Run RocketScreens on Fire TV, Android, and other supported physical player devices to display your content on connected screens.',
  },
  {
    id: 'desktop',
    title: 'Desktop Player',
    description:
      'Turn an existing desktop computer or laptop into a digital signage player and display your content on connected screens.',
  },
  {
    id: 'web',
    title: 'Web Player',
    description:
      'Display your content directly through a supported web browser, without requiring a dedicated physical signage player.',
  },
] as const;

export function PlayerTypesSection() {
  const [activeType, setActiveType] = useState<PlayerTypeId>('android');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const [isPaused, setIsPaused] = useState(false);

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
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Auto-scroll / auto-cycle through player tabs when visible and not hovered
  useEffect(() => {
    if (!isVisible || isPaused) return;

    const interval = setInterval(() => {
      setActiveType((current) => {
        const order: PlayerTypeId[] = ['android', 'desktop', 'web'];
        const currentIndex = order.indexOf(current);
        const nextIndex = (currentIndex + 1) % order.length;
        return order[nextIndex];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isVisible, isPaused]);

  return (
    <section
      ref={sectionRef}
      aria-label="Power Every Screen, Your Way"
      className="player-types-section"
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className={`pt-heading-wrapper ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="pt-heading-title">
            <span className="pt-heading-line">Choose How to Power</span>
            <span className="pt-heading-line">Your Digital Signage</span>
          </h2>
        </div>

        {/* 3 Player Type Selection Cards */}
        <div
          className={`pt-cards-grid ${isVisible ? 'is-visible' : ''}`}
          role="tablist"
          aria-label="Select player type"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {PLAYER_TYPES.map((type) => {
            const isActive = type.id === activeType;
            return (
              <button
                key={type.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                id={`pt-tab-${type.id}`}
                onClick={() => {
                  setActiveType(type.id);
                  setIsPaused(true);
                }}
                className={`pt-card-btn ${isActive ? 'is-active' : ''}`}
              >
                <span className="pt-card-title">{type.title}</span>
                <span className="pt-card-description">{type.description}</span>
              </button>
            );
          })}
        </div>

        {/* Central Connection Diagram with brand/primary logo */}
        <PlayerConnectionDiagram activeType={activeType} isVisible={isVisible} />

        {/* Dotted Dashboard Preview Panel */}
        <PlayerPreviewPanel activeType={activeType} isVisible={isVisible} />
      </Container>
    </section>
  );
}
