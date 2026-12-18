'use client';

import React, { useId, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import { VideoPlayerModal } from '@/components/resources/VideoTutorials';
import type { VideoTutorialItem } from '@/components/resources/VideoTutorials/TutorialDirectory/tutorials-data';
import type { IntegrationDetailConfig } from '@/data/integrations';
import './integration-video.css';

export interface IntegrationVideoProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationVideo({ integration }: IntegrationVideoProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const filterId = useId().replace(/:/g, '');

  const { videoDemo, name, logo } = integration;
  const thumbnail = videoDemo?.thumbnail;
  const videoUrl = videoDemo?.videoUrl;
  const playButtonLabel =
    videoDemo?.playButtonLabel ?? `Play ${name} integration video`;
  const videoTitle = videoDemo?.title ?? `${name} Integration Walkthrough`;
  const hasPlayableVideo = Boolean(videoUrl);

  const modalThumbnail = thumbnail?.src ?? logo.src;
  const modalTutorial: VideoTutorialItem | null =
    isModalOpen && hasPlayableVideo && videoUrl && modalThumbnail
      ? {
          id: `${integration.slug}-demo-video`,
          title: videoTitle,
          category: 'Dashboards and Analytics',
          thumbnailSrc: modalThumbnail,
          thumbnailAlt: thumbnail?.alt ?? `${name} video thumbnail`,
          videoUrl,
          displayOrder: 1,
          isPublished: true,
        }
      : null;

  const handlePlayClick = () => {
    if (!hasPlayableVideo) return;
    setIsModalOpen(true);
  };

  return (
    <section
      aria-label={`${name} Video Demonstration`}
      data-section-slot="integration-video"
      className="id-video-section"
    >
      <Container size="xl">
        <div className="id-video-frame">
          {thumbnail ? (
            <Image
              src={thumbnail.src}
              alt={thumbnail.alt}
              sizes="(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 960px"
              className="id-video-thumb"
            />
          ) : (
            <div className="id-video-fallback-bg" aria-hidden="true" />
          )}

          <button
            type="button"
            className="id-video-play-btn"
            aria-label={playButtonLabel}
            aria-disabled={!hasPlayableVideo}
            onClick={handlePlayClick}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 86 86"
              fill="none"
              className="id-video-play-svg"
              aria-hidden="true"
            >
              <g filter={`url(#${filterId})`}>
                <circle
                  cx="42.5547"
                  cy="38.0273"
                  r="32.0435"
                  fill="white"
                  strokeWidth="2.91304"
                  stroke="#D91C8B"
                />
                <path
                  d="M54.6407 35.0902C56.9046 36.3973 56.9046 39.6648 54.6407 40.9719L39.0588 49.9681C36.795 51.2751 33.9651 49.6413 33.9651 47.0273V29.0348C33.9651 26.4208 36.795 24.787 39.0588 26.094L54.6407 35.0902Z"
                  fill="#D91C8B"
                />
              </g>
              <defs>
                <filter
                  id={filterId}
                  x="-0.000716209"
                  y="-0.000358105"
                  width="85.1108"
                  height="85.1108"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feOffset dy="4.5277" />
                  <feGaussianBlur stdDeviation="4.5277" />
                  <feComposite in2="hardAlpha" operator="out" />
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.05 0"
                  />
                  <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_1193_3222"
                  />
                  <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_1193_3222"
                    result="shape"
                  />
                </filter>
              </defs>
            </svg>
          </button>
        </div>
      </Container>

      <VideoPlayerModal
        tutorial={modalTutorial}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
}
