import type { Metadata } from 'next';
import React from 'react';
import {
  VideoTutorialsHero,
  TutorialDirectory,
} from '@/components/resources';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'RocketScreens Video Tutorials: Setup, Channels & App Connections',
  description:
    'Watch short RocketScreens tutorials: sign up, create a channel, add devices and connect Power BI, Salesforce, Tableau, Jira, Asana and more.',
  openGraph: {
    title: 'RocketScreens video tutorials',
    description: 'From sign-up to a live screen in short videos.',
    type: 'website',
  },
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
