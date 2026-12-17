import type { Metadata } from 'next';
import React from 'react';
import {
  RecipesHero,
  AboutRecipes,
  RecipesUseCases,
} from '@/components/recipes';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Digital Signage Recipes | RocketScreens',
  description:
    'Discover ready-to-use digital signage content combinations for HR, finance, sales, marketing, operations and more with RocketScreens.',
  openGraph: {
    title: 'Digital Signage Recipes | RocketScreens',
    description:
      'Discover ready-to-use digital signage content combinations for HR, finance, sales, marketing, operations and more with RocketScreens.',
    type: 'website',
  },
};

export default function RecipesPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Planned Section Order for Recipes Page:
            1. Recipes Hero
            2. App Download Announcement Strip (FixedBottomCTA)
            3. About Recipes
            4. Smart Screens for Every Space (12 Recipe Categories)
            5. Global Shared Footer
        */}
        <RecipesHero />
        <AboutRecipes />
        <RecipesUseCases />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared App Download Strip / Fixed Bottom CTA */}
      <FixedBottomCTA />
    </div>
  );
}
