import React from 'react';
import { Container } from '@/components/ui';
import {
  RECIPES_CATEGORIES_SECTION_DATA,
  RECIPE_CATEGORIES,
} from '@/data/recipes';

export function RecipesCategoriesPlaceholder() {
  return (
    <section
      aria-label="Smart Screens for Every Space"
      data-section-slot="recipes-categories"
      className="py-14 bg-white"
    >
      <Container size="xl">
        <div className="border border-dashed border-neutral-200 rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            Section Slot 04 — {RECIPES_CATEGORIES_SECTION_DATA.heading} ({RECIPE_CATEGORIES.length} categories prepared)
          </p>
          <ul className="flex flex-wrap gap-2 text-xs text-neutral-700 mt-4">
            {RECIPE_CATEGORIES.map((category) => (
              <li
                key={category.id}
                className="px-3 py-1 rounded-md bg-neutral-100"
              >
                {category.title}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
