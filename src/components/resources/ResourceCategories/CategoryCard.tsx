import React from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

export interface CategoryCardProps {
  /** Card title (e.g. "Video Tutorials") */
  title: string;
  /** Short supporting description */
  description: string;
  /** CTA label (e.g. "Watch Videos") */
  ctaText: string;
  /** Target link */
  ctaHref: string;
  /** 3D illustration asset */
  imageSrc: StaticImageData;
  /** Accessible alt text */
  imageAlt?: string;
  /** Stagger delay in milliseconds */
  delayMs?: number;
}

export function CategoryCard({
  title,
  description,
  ctaText,
  ctaHref,
  imageSrc,
  imageAlt = '',
  delayMs = 0,
}: CategoryCardProps) {
  return (
    <Link
      href={ctaHref}
      className="resource-category-card"
      style={{
        transitionDelay: `${delayMs}ms`,
      }}
      aria-label={`${title} - ${ctaText}`}
    >
      {/* Top Header Information */}
      <div className="resource-card-content">
        <h3 className="resource-card-title">{title}</h3>
        <p className="resource-card-description">{description}</p>
        <div className="resource-card-cta">
          <span>{ctaText}</span>
          <span className="resource-card-cta-arrow" aria-hidden="true">
            &rarr;
          </span>
        </div>
      </div>

      {/* Lower Visual Illustration */}
      <div className="resource-card-visual">
        <Image
          src={imageSrc}
          alt={imageAlt || `${title} illustration`}
          className="resource-card-img"
          sizes="(max-width: 640px) 220px, (max-width: 1024px) 30vw, 240px"
        />
      </div>
    </Link>
  );
}

