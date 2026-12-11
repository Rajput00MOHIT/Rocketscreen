'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { Container } from '@/components/ui';
import dedicatedImg from '@/assets/product/3 way/Dedicated.png';
import computerImg from '@/assets/product/3 way/Computer.png';
import noHardwareImg from '@/assets/product/3 way/No Hardware.png';
import './three-players-showcase.css';

export interface PlayerDetailItem {
  id: 'physical' | 'desktop' | 'webtv';
  label: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  benefits: readonly string[];
  visualSide: 'left' | 'right';
  image: StaticImageData;
  imageAlt: string;
}

export const THREE_PLAYERS_DATA: readonly PlayerDetailItem[] = [
  {
    id: 'physical',
    label: 'Physical Player',
    headingLine1: 'Dedicated Hardware',
    headingLine2: 'Effortless Display',
    description:
      'Turn any display into digital signage. Connect a media player, install RocketScreens, and start showcasing your content.',
    benefits: [
      'Dedicated hardware connection',
      'Supports real-time content updates',
      'Reliable digital signage experience',
    ],
    visualSide: 'right',
    image: dedicatedImg,
    imageAlt: 'RocketScreens Physical Media Player hardware device',
  },
  {
    id: 'desktop',
    label: 'Desktop Player',
    headingLine1: 'Computer Connected',
    headingLine2: 'Displaying',
    description:
      'Install RocketScreens, connect your computer to a display, and start showcasing content.',
    benefits: [
      'Easy desktop application setup',
      'Connect directly to your display',
      'Use an existing computer',
    ],
    visualSide: 'left',
    image: computerImg,
    imageAlt: 'RocketScreens Desktop Player on an all-in-one computer display',
  },
  {
    id: 'webtv',
    label: 'WebTV Player',
    headingLine1: 'No Hardware',
    headingLine2: 'Just Play',
    description:
      'Turn your Smart TV into digital signage using its browser. Register, claim your player, and start displaying content.',
    benefits: [
      'No dedicated hardware required',
      'Quick and simple registration',
      'Also accessible through a compatible PC browser',
    ],
    visualSide: 'right',
    image: noHardwareImg,
    imageAlt: 'RocketScreens WebTV Player on a Smart TV with media box and remote control',
  },
] as const;

export function ThreePlayersShowcase() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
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
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Find the Perfect Way to Power Your Screens"
      className={`tp-showcase-section ${isVisible ? 'is-visible' : ''}`}
    >
      <Container size="xl">
        <div className="tp-showcase-inner">
          <div className="tp-showcase-header">
            <h2 className="tp-showcase-heading">
              <span className="tp-showcase-heading-line">
                Find the Perfect Way to
              </span>
              <span className="tp-showcase-heading-line">
                Power Your Screens
              </span>
            </h2>
          </div>

          <div className="tp-showcase-list">
            {THREE_PLAYERS_DATA.map((player) => (
              <article
                key={player.id}
                className={`tp-player-row ${
                  player.visualSide === 'left' ? 'tp-player-row--visual-left' : ''
                }`}
              >
                <div className="tp-player-copy">
                  <span className="tp-player-pill">{player.label}</span>
                  <h3 className="tp-player-title">
                    <span className="tp-player-title-line">
                      {player.headingLine1}
                    </span>
                    <span className="tp-player-title-line">
                      {player.headingLine2}
                    </span>
                  </h3>
                  <p className="tp-player-desc">{player.description}</p>

                  <div className="tp-player-benefits-wrap">
                    <p className="tp-player-benefits-label">Key Benefits:</p>
                    <ul className="tp-player-benefits">
                      {player.benefits.map((benefit) => (
                        <li key={benefit} className="tp-player-benefit-item">
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="tp-player-visual-card">
                  <Image
                    src={player.image}
                    alt={player.imageAlt}
                    className="tp-player-visual-img"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
