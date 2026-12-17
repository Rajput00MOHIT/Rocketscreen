import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import type { IntegrationDetailConfig } from '@/data/integrations';
import './integration-setup-video.css';

export interface IntegrationSetupVideoProps {
  integration: IntegrationDetailConfig;
}

export function IntegrationSetupVideo({
  integration,
}: IntegrationSetupVideoProps) {
  const { setupVideo, name } = integration;
  const hasRealVideo =
    Boolean(setupVideo.videoUrl) && setupVideo.isVideoAvailable !== false;

  return (
    <section
      aria-label={`${name} Setup Tutorial`}
      data-section-slot="integration-setup-video"
      className="id-setup-section"
    >
      <Container size="xl">
        <header className="id-setup-header">
          <h2 className="id-setup-heading">{setupVideo.heading}</h2>
          <p className="id-setup-description">{setupVideo.description}</p>
        </header>

        <div className="id-setup-backdrop">
          <div className="id-setup-player-frame">
            {hasRealVideo && setupVideo.videoUrl ? (
              <video
                className="id-setup-video"
                src={setupVideo.videoUrl}
                poster={setupVideo.posterImage?.src.src}
                controls
                playsInline
                preload="metadata"
                aria-label={`${name} setup tutorial video`}
              />
            ) : setupVideo.posterImage ? (
              <Image
                src={setupVideo.posterImage.src}
                alt={setupVideo.posterImage.alt}
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 84vw, 720px"
                className="id-setup-poster-img"
              />
            ) : (
              <div className="id-setup-empty-preview">
                {name} setup tutorial preview ({setupVideo.durationLabel})
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
