'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { LEADERSHIP_MEMBERS } from './leadership-data';
import './leadership.css';

export interface LeadershipProps {
  className?: string;
}

export function Leadership({ className = '' }: LeadershipProps) {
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
      aria-labelledby="about-leadership-heading"
      className={['about-leadership-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className={`about-leadership-header ${isVisible ? 'is-visible' : ''}`}>
          <h2 id="about-leadership-heading" className="about-leadership-heading">
            <span className="about-leadership-heading-line">
              Meet RocketScreens
            </span>{' '}
            <span className="about-leadership-heading-line">Leadership</span>
          </h2>
        </div>

        {/* Two Equal-Width Profiles */}
        <div className="about-leadership-grid">
          {LEADERSHIP_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              className={`about-leadership-card ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="about-leadership-avatar-wrapper">
                <Image
                  src={member.imageSrc}
                  alt={member.imageAlt}
                  sizes="(max-width: 768px) 164px, (max-width: 1024px) 184px, 204px"
                  className="about-leadership-avatar"
                />
              </div>
              <h3 className="about-leadership-name">{member.name}</h3>
              <p className="about-leadership-designation">{member.designation}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
