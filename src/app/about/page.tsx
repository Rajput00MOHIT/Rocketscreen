import type { Metadata } from 'next';
import React from 'react';
import {
  AboutHero,
  AboutStory,
  Leadership,
  MissionVision,
  CoreValues,
  PlatformCapabilities,
} from '@/components/about';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Making Every Screen More Meaningful. We believe screens should connect people, simplify communication, and bring ideas to life.',
};

export default function AboutPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Planned Section Order for About Us Page:
            1. AboutHero
            2. AboutStory (A Better Way to Manage Every Screen)
            3. Leadership (Meet RocketScreens Leadership)
            4. MissionVision (Our Mission & Our Vision)
            5. CoreValues (What Drives Everything We Do)
            6. PlatformCapabilities (One Platform. Endless Screen Possibilities)
            7. Footer (Global shared footer - Reused)
        */}
        <AboutHero />
        <AboutStory />
        <Leadership />
        <MissionVision />
        <CoreValues />
        <PlatformCapabilities />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
