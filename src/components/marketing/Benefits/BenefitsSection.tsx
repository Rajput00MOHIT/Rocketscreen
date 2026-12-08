'use client';

import React, { useEffect, useRef, useState } from 'react';
import { StaticImageData } from 'next/image';
import { Container } from '@/components/ui';
import { BenefitCard } from './BenefitCard';
import centralizedMgmtImg from '@/assets/Benefits/Centralized management illustration.png';
import connectedContentImg from '@/assets/Benefits/Connected content illustration.png';
import easyToScaleImg from '@/assets/Benefits/Multi-screen scaling illustration.png';
import alwaysUpToDateImg from '@/assets/Benefits/Scheduling calendar illustration.png';
import './benefits.css';

export interface BenefitItemData {
  id: string;
  title: string;
  description: string;
  imageSrc: StaticImageData;
  delayMs: number;
}

const BENEFITS_DATA: BenefitItemData[] = [
  {
    id: 'centralized-management',
    title: 'Centralized Management',
    description:
      'Manage your screens, players, content, and display schedules from one centralized digital signage platform.',
    imageSrc: centralizedMgmtImg,
    delayMs: 100,
  },
  {
    id: 'connected-content',
    title: 'Connected Content',
    description:
      'Connect 120+ applications and bring dashboards, reports, websites, and other business content directly to your screens.',
    imageSrc: connectedContentImg,
    delayMs: 200,
  },
  {
    id: 'easy-to-scale',
    title: 'Easy to Scale',
    description:
      'Manage multiple screens, players, and locations from one platform as your digital signage network grows.',
    imageSrc: easyToScaleImg,
    delayMs: 300,
  },
  {
    id: 'always-up-to-date',
    title: 'Flexible Scheduling',
    description:
      'Schedule content and update your displays whenever needed, so the right information appears on the right screens.',
    imageSrc: alwaysUpToDateImg,
    delayMs: 400,
  },
];

export interface BenefitsSectionProps {
  className?: string;
}

export function BenefitsSection({ className = '' }: BenefitsSectionProps = {}) {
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

    // Immediate check if element is near viewport
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.5) {
      setIsVisible(true);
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
        rootMargin: '100px 0px 0px 0px',
      }
    );

    observer.observe(element);

    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
    }, 500);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Discover the Benefits of RocketScreens"
      className={`benefits-section ${className}`.trim()}
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className={`benefits-heading-wrapper ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="benefits-heading-title">
            <span className="benefits-heading-line">Everything You Need to</span>
            <span className="benefits-heading-line">Manage Your Digital Signage</span>
          </h2>
        </div>

        {/* 2x2 Grid with Thin Dividers */}
        <div className="benefits-grid">
          {BENEFITS_DATA.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              title={benefit.title}
              description={benefit.description}
              imageSrc={benefit.imageSrc}
              isVisible={isVisible}
              delayMs={benefit.delayMs}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
