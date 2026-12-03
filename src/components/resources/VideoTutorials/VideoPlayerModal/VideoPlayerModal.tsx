'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import type { VideoTutorialItem } from '../TutorialDirectory/tutorials-data';
import './video-player-modal.css';

export interface VideoPlayerModalProps {
  tutorial: VideoTutorialItem | null;
  onClose: () => void;
}

export function VideoPlayerModal({ tutorial, onClose }: VideoPlayerModalProps) {
  useEffect(() => {
    if (!tutorial) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [tutorial, onClose]);

  if (!tutorial) return null;

  return (
    <div
      className="vt-modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="vt-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vt-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="vt-modal-header">
          <h3 id="vt-modal-title" className="vt-modal-title">
            {tutorial.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="vt-modal-close"
            aria-label="Close video player"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="vt-modal-body">
          {tutorial.videoUrl ? (
            <video
              src={tutorial.videoUrl}
              controls
              autoPlay
              className="vt-modal-video"
            />
          ) : (
            <div className="vt-modal-unavailable">
              <Image
                src={tutorial.thumbnailSrc}
                alt={tutorial.thumbnailAlt}
                className="vt-modal-unavailable-img"
              />
              <div className="vt-modal-unavailable-overlay">
                <p className="vt-modal-unavailable-title">
                  Video Source Unavailable
                </p>
                <p className="vt-modal-unavailable-text">
                  The video stream for &ldquo;{tutorial.title}&rdquo; has not been
                  configured yet.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
