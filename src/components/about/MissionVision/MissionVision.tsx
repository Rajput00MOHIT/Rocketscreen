'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { MISSION_VISION_ITEMS, MissionVisionItem } from './mission-vision-data';
import './mission-vision.css';

export interface MissionVisionProps {
  items?: readonly MissionVisionItem[];
  className?: string;
}

export function MissionVision({
  items = MISSION_VISION_ITEMS,
  className = '',
}: MissionVisionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 }
    );

    observer.observe(el);

    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
      observer.disconnect();
    }, 800);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-mv-heading"
      className={['about-mv-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className={`about-mv-header ${isVisible ? 'is-visible' : ''}`}>
          <h2 id="about-mv-heading" className="about-mv-heading">
            <span className="about-mv-heading-line">
              Discover the Benefits of
            </span>{' '}
            <span className="about-mv-heading-line">RocketScreens</span>
          </h2>
        </div>

        {/* Two Equal-Width Columns */}
        <div className="about-mv-grid">
          {items.map((item, index) => (
            <article
              key={item.id}
              className={`about-mv-card ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="about-mv-illustration-wrap">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  sizes="(max-width: 768px) 100vw, 460px"
                  className="about-mv-img"
                />
              </div>
              <h3 className="about-mv-title">{item.title}</h3>
              <p className="about-mv-description">{item.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
