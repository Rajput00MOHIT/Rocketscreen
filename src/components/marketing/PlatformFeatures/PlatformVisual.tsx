import React from 'react';
import Image, { StaticImageData } from 'next/image';
import integrationsImg from '@/assets/Platform/Integration.png';
import contentImg from '@/assets/Platform/content.png';
import channelsImg from '@/assets/Platform/chenel.png';
import playersImg from '@/assets/Platform/Player.png';
import schedulingImg from '@/assets/Platform/scheduling.png';

export type PlatformFeatureId =
  | 'integrations'
  | 'content'
  | 'channels'
  | 'players'
  | 'scheduling';

export interface PlatformVisualProps {
  featureId: PlatformFeatureId;
}

const PLATFORM_VISUALS: Record<
  PlatformFeatureId,
  { src: StaticImageData; alt: string }
> = {
  integrations: {
    src: integrationsImg,
    alt: 'RocketScreens integrations workflow connecting business apps and dashboards',
  },
  content: {
    src: contentImg,
    alt: 'RocketScreens content management library for images, PDFs, videos, and presentations',
  },
  channels: {
    src: channelsImg,
    alt: 'RocketScreens channel builder combining apps and content into screen playlists',
  },
  players: {
    src: playersImg,
    alt: 'RocketScreens centralized player management across connected screens and devices',
  },
  scheduling: {
    src: schedulingImg,
    alt: 'RocketScreens scheduling calendar for automating when channels play on screens',
  },
};

export function PlatformVisual({ featureId }: PlatformVisualProps) {
  const visual = PLATFORM_VISUALS[featureId];
  const isExpanded = featureId !== 'integrations';

  return (
    <div key={featureId} className="pf-illustration-container">
      <Image
        src={visual.src}
        alt={visual.alt}
        priority={featureId === 'integrations'}
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 84vw, 620px"
        className={`pf-illustration-img ${isExpanded ? 'pf-illustration-img--expanded' : ''}`}
      />
    </div>
  );
}
