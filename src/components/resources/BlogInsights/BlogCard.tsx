import React from 'react';
import Image, { StaticImageData } from 'next/image';
import Link from 'next/link';

export interface BlogCardProps {
  /** Article title */
  title: string;
  /** Short summary description */
  description: string;
  /** CTA link text (defaults to "Read Article") */
  ctaText?: string;
  /** Destination route / URL */
  ctaHref: string;
  /** Cover image asset */
  imageSrc: StaticImageData;
  /** Meaningful alt text */
  imageAlt: string;
  /** Stagger delay in milliseconds */
  delayMs?: number;
}

export function BlogCard({
  title,
  description,
  ctaText = 'Read Article',
  ctaHref,
  imageSrc,
  imageAlt,
  delayMs = 0,
}: BlogCardProps) {
  return (
    <article className="blog-article-item">
      <Link
        href={ctaHref}
        className="blog-article-card"
        style={{
          transitionDelay: `${delayMs}ms`,
        }}
        aria-label={`${title} - ${ctaText}`}
      >
        {/* Aspect Ratio 16:9 Image Wrapper */}
        <div className="blog-article-image-wrapper">
          <Image
            src={imageSrc}
            alt={imageAlt}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
            className="blog-article-img"
          />
        </div>

        {/* Editorial Content Below Image */}
        <div className="blog-article-content">
          <h3 className="blog-article-title">{title}</h3>
          <p className="blog-article-desc">{description}</p>
          <div className="blog-article-cta">
            <span>{ctaText}</span>
            <span className="blog-article-cta-arrow" aria-hidden="true">
              &rarr;
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

