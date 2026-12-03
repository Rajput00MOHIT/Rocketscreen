'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui';
import { CORE_VALUES_DATA, CoreValueItem } from './core-values-data';
import './core-values.css';

export interface CoreValuesProps {
  items?: readonly CoreValueItem[];
  className?: string;
}

export function CoreValues({
  items = CORE_VALUES_DATA,
  className = '',
}: CoreValuesProps) {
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
      aria-labelledby="about-values-heading"
      className={['about-values-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className={`about-values-header ${isVisible ? 'is-visible' : ''}`}>
          <h2 id="about-values-heading" className="about-values-heading">
            <span className="about-values-heading-line">What Drives</span>{' '}
            <span className="about-values-heading-line">Everything We Do</span>
          </h2>
        </div>

        {/* Four Equal-Width Value Cards */}
        <div className="about-values-grid">
          {items.map((item, index) => (
            <article
              key={item.id}
              className={`about-values-card ${isVisible ? 'is-visible' : ''}`}
              style={{ transitionDelay: `${(index + 1) * 75}ms` }}
            >
              <div className="about-values-card-top">
                <h3 className="about-values-title">{item.title}</h3>
                <p className="about-values-description">{item.description}</p>
                <Link href={item.ctaHref} className="about-values-cta">
                  <span>{item.ctaLabel}</span>
                  <span className="about-values-cta-arrow" aria-hidden="true">
                    <ArrowRight size={15} />
                  </span>
                </Link>
              </div>

              <div className="about-values-illustration-wrap">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  sizes="(max-width: 640px) 170px, (max-width: 1024px) 170px, 180px"
                  className="about-values-img"
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
