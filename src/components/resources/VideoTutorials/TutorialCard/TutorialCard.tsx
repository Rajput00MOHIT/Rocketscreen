import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import type { VideoTutorialItem } from '../TutorialDirectory/tutorials-data';
import './tutorial-card.css';

export interface TutorialCardProps {
  tutorial: VideoTutorialItem;
  onSelect: (tutorial: VideoTutorialItem) => void;
  className?: string;
}

export function TutorialCard({
  tutorial,
  onSelect,
  className = '',
}: TutorialCardProps) {
  return (
    <article className={['vt-card', className].filter(Boolean).join(' ')}>
      <button
        type="button"
        onClick={() => onSelect(tutorial)}
        className="vt-card-trigger"
        aria-label={`Play ${tutorial.title} video tutorial`}
      >
        <div className="vt-card-thumb-wrap">
          <Image
            src={tutorial.thumbnailSrc}
            alt={tutorial.thumbnailAlt}
            sizes="(max-width: 768px) 100vw, 560px"
            className="vt-card-thumb"
          />
          <span className="vt-card-play-btn" aria-hidden="true">
            <Play size={22} className="vt-card-play-icon" />
          </span>
        </div>
        <h3 className="vt-card-title">{tutorial.title}</h3>
      </button>
    </article>
  );
}
