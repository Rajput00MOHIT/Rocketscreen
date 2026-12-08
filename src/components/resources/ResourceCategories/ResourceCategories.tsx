'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui';
import { ROUTES } from '@/lib/constants/routes';
import { CategoryCard, CategoryCardProps } from './CategoryCard';
import videoImg from '@/assets/resources/images/section 2/video.png';
import knlgImg from '@/assets/resources/images/section 2/knlg.png';
import blogImg from '@/assets/resources/images/section 2/blog.png';
import './resource-categories.css';

export interface CategoryItemConfig extends Omit<CategoryCardProps, 'delayMs'> {
  id: string;
}

export interface ResourceCategoriesProps {
  /** Optional section heading line 1 override */
  headingLine1?: string;
  /** Optional section heading line 2 override */
  headingLine2?: string;
  /** Optional custom card data items */
  items?: CategoryItemConfig[];
  /** Optional container class */
  className?: string;
}

const DEFAULT_CATEGORY_ITEMS: CategoryItemConfig[] = [
  {
    id: 'video-tutorials',
    title: 'Video Tutorials',
    description: 'Learn through quick, practical walkthroughs.',
    ctaText: 'Watch Videos',
    ctaHref: ROUTES.marketing.videoTutorials,
    imageSrc: videoImg,
    imageAlt: '3D pink video camera illustration on circular pedestal',
  },
  {
    id: 'knowledge-base',
    title: 'Knowledge Base',
    description: 'Find helpful guides, answers, and step-by-step instructions.',
    ctaText: 'Browse Guides',
    ctaHref: ROUTES.marketing.support,
    imageSrc: knlgImg,
    imageAlt: '3D pink document and reporting chart illustration on circular pedestal',
  },
  {
    id: 'blog-insights',
    title: 'Blogs & Insights',
    description: 'Explore industry insights, product updates, and digital signage ideas.',
    ctaText: 'Read Articles',
    ctaHref: ROUTES.marketing.blog,
    imageSrc: blogImg,
    imageAlt: '3D pink connected modular frames and spheres illustration',
  },
];

export function ResourceCategories({
  headingLine1 = 'Everything You Need to',
  headingLine2 = 'Get Started',
  items = DEFAULT_CATEGORY_ITEMS,
  className = '',
}: ResourceCategoriesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    // Respect reduced motion settings
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    // Immediate check if element is already in/near viewport on load
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.25) {
      setIsVisible(true);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: '120px 0px 0px 0px',
      }
    );

    observer.observe(element);

    // Safety fallback timer so content is never stuck in hidden state
    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
    }, 400);

    return () => {
      observer.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Everything You Need to Get Started"
      className={`resource-categories-section ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      <Container size="xl">
        {/* Centered Section Heading */}
        <h2 className="resource-categories-heading">
          <span className="resource-categories-heading-line">{headingLine1}</span>
          <span className="resource-categories-heading-line">{headingLine2}</span>
        </h2>

        {/* Three Equal-Width Cards */}
        <div className="resource-categories-grid">
          {items.map((item, index) => (
            <CategoryCard
              key={item.id}
              title={item.title}
              description={item.description}
              ctaText={item.ctaText}
              ctaHref={item.ctaHref}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              delayMs={index * 120}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
