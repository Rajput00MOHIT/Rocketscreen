'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import betterWayImg from '@/assets/about us/A better way.png';
import './about-story.css';

export interface AboutStoryProps {
  className?: string;
}

export function AboutStory({ className = '' }: AboutStoryProps) {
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
      aria-labelledby="about-story-heading"
      className={['about-story-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        {/* Centered Section Heading */}
        <div className={`about-story-header ${isVisible ? 'is-visible' : ''}`}>
          <h2 id="about-story-heading" className="about-story-heading">
            <span className="about-story-heading-line">A Better Way to</span>{' '}
            <span className="about-story-heading-line">Manage Every Screen</span>
          </h2>
        </div>

        {/* Two-Column Content */}
        <div className="about-story-grid">
          {/* Left Column: Narrative */}
          <div className={`about-story-text-col ${isVisible ? 'is-visible' : ''}`}>
            <p className="about-story-paragraph">
              As businesses grow, keeping information consistent and accessible across
              multiple screens can become challenging. Disconnected tools, manual updates,
              and scattered content make it harder to share the right information with the
              right people.
            </p>

            <h3 className="about-story-subheading">
              <span className="about-story-subheading-line">
                That&apos;s Where RocketScreens Comes In
              </span>{' '}

            </h3>

            <p className="about-story-paragraph">
              RocketScreens brings business applications, content, and digital displays
              together in one centralized platform. Connect the tools you already use,
              organize content into channels, schedule what appears on your screens, and
              manage your displays from one place.
            </p>

            <div className="about-story-accent-line" aria-hidden="true" />
          </div>

          {/* Right Column: Illustration */}
          <div className={`about-story-media-col ${isVisible ? 'is-visible' : ''}`}>
            <div className="about-story-card">
              <Image
                src={betterWayImg}
                alt="Overlapping RocketScreens browser and content panels connected with status indicators"
                sizes="(max-width: 768px) 100vw, 560px"
                className="about-story-img"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
