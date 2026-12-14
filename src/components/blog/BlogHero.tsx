import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroBlogImg from '@/assets/blog/hero blog.png';
import './blog-hero.css';

export interface BlogHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
  className?: string;
}

export function BlogHero({
  badgeText = 'Blog',
  headingLine1 = 'Ideas for putting',
  headingLine2 = 'your business on screen',
  description = 'Practical guides on live dashboards, workplace communication and choosing digital signage software — from the RocketScreens team.',
  className = '',
}: BlogHeroProps) {
  return (
    <section
      aria-label="Blog Hero"
      className={['blog-hero-section', className].filter(Boolean).join(' ')}
    >
      {/* Subtle warm peach/pink ambient glow behind the illustration */}
      <div className="blog-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="blog-hero-content">
          {/* Category Badge: "Blogs" */}
          <div className="blog-hero-badge" role="status">
            <span>{badgeText}</span>
          </div>

          {/* Two-line Main Heading */}
          <h1 className="blog-hero-heading">
            <span className="blog-hero-heading-line">{headingLine1}</span>{' '}
            <span className="blog-hero-heading-line">{headingLine2}</span>
          </h1>

          {/* Supporting Description */}
          <p className="blog-hero-description">{description}</p>

          {/* 3D Blog Cards & Display Illustration */}
          <div className="blog-hero-showcase">
            <Image
              src={heroBlogImg}
              alt="3D RocketScreens digital display with three overlapping blog article cards featuring pink image placeholders"
              priority
              sizes="(max-width: 768px) 92vw, 560px"
              className="blog-hero-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
