import React from 'react';
import Image, { StaticImageData } from 'next/image';
import physicalImg from '@/assets/digital singnage /physical.png';
import desktopImg from '@/assets/digital singnage /desktop.png';
import webImg from '@/assets/digital singnage /Web.png';
import bgDottedImg from '@/assets/bg.png';
import { PlayerTypeId } from './PlayerConnectionDiagram';

export interface PlayerPreviewPanelProps {
  activeType: PlayerTypeId;
  isVisible?: boolean;
}

const PLAYER_PREVIEWS: Record<
  PlayerTypeId,
  { image: StaticImageData; alt: string }
> = {
  android: {
    image: physicalImg,
    alt: 'RocketScreens running on Physical player hardware and display',
  },
  desktop: {
    image: desktopImg,
    alt: 'RocketScreens running on Desktop player display',
  },
  web: {
    image: webImg,
    alt: 'RocketScreens running on Web player browser interface',
  },
};

export function PlayerPreviewPanel({
  activeType,
  isVisible = true,
}: PlayerPreviewPanelProps) {
  const currentPreview = PLAYER_PREVIEWS[activeType] || PLAYER_PREVIEWS.android;

  return (
    <div
      className={`pt-preview-panel ${isVisible ? 'is-visible' : ''}`}
      role="region"
      aria-label="Player dashboard interface preview"
    >
      {/* Background dotted image asset */}
      <div className="pt-bg-container" aria-hidden="true">
        <Image
          src={bgDottedImg}
          alt=""
          fill
          priority
          className="pt-bg-img"
        />
      </div>

      {/* Foreground dashboard mockup */}
      <div className="pt-mockup-wrapper">
        <Image
          key={activeType}
          src={currentPreview.image}
          alt={currentPreview.alt}
          priority
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 84vw, 900px"
          className="pt-mockup-img"
        />
      </div>
    </div>
  );
}
