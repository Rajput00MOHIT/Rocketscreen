import type { Metadata } from 'next';
import React from 'react';
import {
  VideoTutorialsHero,
  TutorialDirectory,
} from '@/components/resources';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Video Tutorials',
  description:
    'Learn to manage content, connect apps, and set up devices with RocketScreens.',
};

export default function VideoTutorialsPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        <VideoTutorialsHero />
        <TutorialDirectory />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
