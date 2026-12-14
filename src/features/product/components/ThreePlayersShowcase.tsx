'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import { Container } from '@/components/ui';
import dedicatedImg from '@/assets/product/three-way/dedicated.png';
import computerImg from '@/assets/product/three-way/computer.png';
import noHardwareImg from '@/assets/product/three-way/no-hardware.png';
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
    headingLine1: 'Best for always-on',
    headingLine2: 'screens',
    description:
      "Plug a supported media player — such as an Amazon Fire TV Stick or an Android media player — into the TV's HDMI port, install the RocketScreens app from the device's app store, and claim the player in your account.",
    benefits: [
      'Runs full-time without tying up a computer',
      'Keeps playing cached content if the network drops',
      'App updates automatically on Fire TV when enabled',
    ],
    visualSide: 'right',
    image: dedicatedImg,
    imageAlt: 'Compact RocketScreens media player connected to a TV',
  },
  {
    id: 'desktop',
    label: 'Desktop Player',
    headingLine1: 'Best when a PC is',
    headingLine2: 'already by the screen',
    description:
      'Install the RocketScreens desktop app on a spare computer connected to the display, sign in and claim the player. Useful for meeting rooms, reception desks and kiosks that already have a PC.',
    benefits: [
      'No new hardware to buy',
      'Desktop app setup in minutes',
      'Same channels and scheduling as every other player',
    ],
    visualSide: 'left',
    image: computerImg,
    imageAlt: 'RocketScreens Desktop Player running on an all-in-one computer',
  },
  {
    id: 'webtv',
    label: 'WebTV Player',
    headingLine1: 'Best for a fast start',
    headingLine2: 'on smart TVs',
    description:
      "Open the RocketScreens player registration link in your smart TV's web browser, claim the player in your account, and start playing in seconds. Also works in a PC browser.",
    benefits: [
      'Nothing to install',
      'Ideal for trials and temporary screens',
      'Available on the Professional plan and above',
    ],
    visualSide: 'right',
    image: noHardwareImg,
    imageAlt: 'RocketScreens WebTV Player on a smart TV with remote control',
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
                Which player is right
              </span>
              <span className="tp-showcase-heading-line">
                for your screen?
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
