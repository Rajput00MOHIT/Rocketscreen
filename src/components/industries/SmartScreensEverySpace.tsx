'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { INDUSTRY_SPACES } from './industries-data';
import './smart-screens.css';

export interface SmartScreensEverySpaceProps {
  headingLine1?: string;
  headingLine2?: string;
}

export function SmartScreensEverySpace({
  headingLine1 = 'Smart Screens for',
  headingLine2 = 'Every Space',
}: SmartScreensEverySpaceProps) {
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
      aria-label="Smart Screens for Every Space"
      className={`ind-spaces-section ${isVisible ? 'is-visible' : ''}`}
    >
      <Container size="xl">
        <div className="ind-spaces-inner">
          <div className="ind-spaces-header">
            <h2 className="ind-spaces-heading">
              <span className="ind-spaces-heading-line">{headingLine1}</span>
              <span className="ind-spaces-heading-line">{headingLine2}</span>
            </h2>
          </div>

          <div className="ind-spaces-grid">
            {INDUSTRY_SPACES.map((item) => (
              <article key={item.id} className="ind-space-card">
                <div className="ind-space-copy">
                  <h3 className="ind-space-title">{item.title}</h3>
                  <p className="ind-space-desc">{item.description}</p>
                </div>

                <div className="ind-space-visual">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    className="ind-space-img"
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
