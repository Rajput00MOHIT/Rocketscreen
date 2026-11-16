'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { IntegrationCategoryItem } from './integration-categories-data';

export interface CategoryRowProps {
  category: IntegrationCategoryItem;
  index: number;
}

export function CategoryRow({ category, index }: CategoryRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [animateReady, setAnimateReady] = useState(false);

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    // Enable animation styles after mount so SSR is immediately visible
    setAnimateReady(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);

    // Fallback timer ensures visibility even if observer doesn't trigger
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 400 + index * 100);

    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [index]);

  const isContentLeft = category.layout === 'content-left';

  return (
    <div
      ref={rowRef}
      className={`integration-category-row ${
        isContentLeft ? 'is-content-left' : 'is-content-right'
      } ${animateReady ? 'animate-ready' : ''} ${isVisible ? 'is-visible' : ''}`}
      style={{
        transitionDelay: `${(index % 2) * 100}ms`,
      }}
    >
      {/* Text Column */}
      <div className="category-text-col">
        <h3 className="category-name">
          {category.titleLines && category.titleLines[1] ? (
            <>
              <span className="block">{category.titleLines[0]}</span>
              <span className="block">{category.titleLines[1]}</span>
            </>
          ) : (
            category.title
          )}
        </h3>
        <p className="category-description">{category.description}</p>
        <p className="category-platforms">{category.platforms}</p>
      </div>

      {/* Media / Illustration Column */}
      <div className="category-media-col">
        <div className="category-illustration-card">
          <Image
            src={category.imageSrc}
            alt={category.imageAlt}
            className="category-illustration-img"
            priority={index === 0}
            sizes="(max-width: 768px) 100vw, 480px"
          />
        </div>
      </div>
    </div>
  );
}
