import React from 'react';
import { Container } from '@/components/ui';
import { RECIPES_HERO_DATA } from '@/data/recipes';

export function RecipesHeroPlaceholder() {
  return (
    <section
      aria-label="Recipes Hero"
      data-section-slot="recipes-hero"
      className="py-16 md:py-24 bg-white"
    >
      <Container size="xl">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-700 mb-4">
            {RECIPES_HERO_DATA.badge}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-4">
            {RECIPES_HERO_DATA.heading}
          </h1>
          <p className="text-base md:text-lg text-neutral-600 mb-8">
            {RECIPES_HERO_DATA.description}
          </p>
          <div className="border border-dashed border-neutral-300 rounded-2xl p-10 text-sm text-neutral-500">
            Section Slot 01 — Recipes Hero Illustration Placeholder
          </div>
        </div>
      </Container>
    </section>
  );
}
