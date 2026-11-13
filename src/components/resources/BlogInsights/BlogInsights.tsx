'use client';

import React, { useEffect, useRef, useState } from 'react';
import { BlogCard, BlogCardProps } from './BlogCard';
import businessDataImg from '@/assets/resources/images/blog/business-data-visibility.png';
import teamCommImg from '@/assets/resources/images/blog/team-communication.png';
import './blog-insights.css';

export interface BlogArticleItemConfig extends Omit<BlogCardProps, 'delayMs'> {
  id: string;
}

export interface BlogInsightsProps {
  /** Optional section heading line 1 override */
  headingLine1?: string;
  /** Optional section heading line 2 override */
  headingLine2?: string;
  /** Optional custom articles list */
  articles?: BlogArticleItemConfig[];
  /** Optional section class */
  className?: string;
}

const DEFAULT_BLOG_ARTICLES: BlogArticleItemConfig[] = [
  {
    id: 'business-data-visibility',
    title: 'Make Your Business Data More Visible with Digital Signage',
    description:
      'Discover how displaying business dashboards and important metrics on shared screens can help teams stay informed.',
    ctaText: 'Read Article',
    ctaHref: '/resources#business-data-visibility',
    imageSrc: businessDataImg,
    imageAlt:
      'Business dashboard displayed on a large screen with a woman viewing performance metrics',
  },
  {
    id: 'team-communication',
    title: 'How Digital Signage Improves Team Communication',
    description:
      'Discover how shared screens help businesses communicate updates and important information.',
    ctaText: 'Read Article',
    ctaHref: '/resources#team-communication',
    imageSrc: teamCommImg,
    imageAlt:
      'Business professional pointing toward a digital signage dashboard while colleagues view updates',
  },
];

export function BlogInsights({
  headingLine1 = 'Blog, Ideas, Insights &',
  headingLine2 = 'Inspiration',
  articles = DEFAULT_BLOG_ARTICLES,
  className = '',
}: BlogInsightsProps) {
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

    // Fallback timer so articles are never stuck hidden in non-scrolled views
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
      aria-label="Blog, Ideas, Insights & Inspiration"
      className={`blog-insights-section ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      <div className="blog-insights-container">
        {/* Centered Editorial Heading */}
        <h2 className="blog-insights-heading">
          <span className="blog-insights-heading-line">{headingLine1}</span>
          <span className="blog-insights-heading-line">{headingLine2}</span>
        </h2>

        {/* Two-Column Editorial Article Cards Grid */}
        <div className="blog-insights-grid">
          {articles.map((article, index) => (
            <BlogCard
              key={article.id}
              title={article.title}
              description={article.description}
              ctaText={article.ctaText}
              ctaHref={article.ctaHref}
              imageSrc={article.imageSrc}
              imageAlt={article.imageAlt}
              delayMs={index * 140}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

