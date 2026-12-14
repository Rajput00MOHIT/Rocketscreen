import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import heroVideoImg from '@/assets/video-tutorials/hero-video.png';
import './video-tutorials-hero.css';

export interface VideoTutorialsHeroProps {
  badgeText?: string;
  headingLine1?: string;
  headingLine2?: string;
  description?: string;
  className?: string;
}

export function VideoTutorialsHero({
  badgeText = 'Video tutorials',
  headingLine1 = 'RocketScreens',
  headingLine2 = 'video tutorials',
  description = 'Short walkthroughs that take you from sign-up to a live screen — then show you how to connect Power BI, Salesforce, Tableau and other apps.',
  className = '',
}: VideoTutorialsHeroProps) {
  return (
    <section
      aria-label="Video Tutorials Hero"
      className={['vt-hero-section', className].filter(Boolean).join(' ')}
    >
      {/* Subtle warm peach/pink ambient glow behind the illustration */}
      <div className="vt-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="vt-hero-content">
          {/* Badge: "Video Tutorials" */}
          <div className="vt-hero-badge" role="status">
            <span>{badgeText}</span>
          </div>

          {/* Two-line Main Heading */}
          <h1 className="vt-hero-heading">
            <span className="vt-hero-heading-line">{headingLine1}</span>{' '}
            <span className="vt-hero-heading-line">{headingLine2}</span>
          </h1>

          {/* Supporting Description */}
          <p className="vt-hero-description">{description}</p>

          {/* 3D Video Player Illustration */}
          <div className="vt-hero-showcase">
            <Image
              src={heroVideoImg}
              alt="3D RocketScreens video player illustration with pink play button, scrub bar, and thumbs-up icon"
              priority
              sizes="(max-width: 940px) 150vw, 720px"
              className="vt-hero-img"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
