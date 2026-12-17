import React from 'react';
import { Container } from '@/components/ui';
import { ABOUT_RECIPES_DATA } from '@/data/recipes';

export function AboutRecipesPlaceholder() {
  return (
    <section
      aria-label="About Recipes"
      data-section-slot="about-recipes"
      className="py-14 bg-white"
    >
      <Container size="xl">
        <div className="border border-dashed border-neutral-200 rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            Section Slot 03 — {ABOUT_RECIPES_DATA.sectionHeading}
          </p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">
            {ABOUT_RECIPES_DATA.heading}
          </h2>
          <p className="text-sm text-neutral-600 max-w-2xl">
            {ABOUT_RECIPES_DATA.description}
          </p>
        </div>
      </Container>
    </section>
  );
}
