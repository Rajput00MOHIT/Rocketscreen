'use client';

import React, { useState } from 'react';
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
              viewBox="0 0 24 24"
              fill="currentColor"
              className="id-video-play-icon"
              aria-hidden="true"
            >
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z" />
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
