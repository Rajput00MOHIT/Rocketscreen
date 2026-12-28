import React from 'react';
import './hero.css';

export interface HeroAnimationCardProps {
  className?: string;
}

export function HeroAnimationCard({ className = '' }: HeroAnimationCardProps) {
  return (
    <div className={`hero-card-viewport ${className}`}>
      <video
        src="/videos/rocketscreen .mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="hero-card-video hero-card-video--desktop"
      />
      <video
        src="/videos/mobile%20view%20RS.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="hero-card-video hero-card-video--mobile"
      />
    </div>
  );
}
