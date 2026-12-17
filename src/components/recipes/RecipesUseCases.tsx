import React from 'react';
import { Container } from '@/components/ui';
import {
  RECIPES_CATEGORIES_SECTION_DATA,
  RECIPE_CATEGORIES,
  type RecipeCategoryItem,
} from '@/data/recipes';
import { RecipeUseCaseCard } from './RecipeUseCaseCard';
import './recipes-use-cases.css';

export interface RecipesUseCasesProps {
  headingLine1?: string;
  headingLine2?: string;
  items?: readonly RecipeCategoryItem[];
}

export function RecipesUseCases({
  headingLine1 = RECIPES_CATEGORIES_SECTION_DATA.headingLines[0],
  headingLine2 = RECIPES_CATEGORIES_SECTION_DATA.headingLines[1],
  items = RECIPE_CATEGORIES,
}: RecipesUseCasesProps) {
  return (
    <section
      aria-label="Smart Screens for Every Space"
      data-section-slot="recipes-categories"
      className="recipes-spaces-section"
    >
      <Container size="xl">
        <div className="recipes-spaces-inner">
          <header className="recipes-spaces-header">
            <h2 className="recipes-spaces-heading">
              <span className="recipes-spaces-heading-line">{headingLine1}</span>
              <span className="recipes-spaces-heading-line">{headingLine2}</span>
            </h2>
          </header>

          <div className="recipes-spaces-grid">
            {items.map((item) => (
              <RecipeUseCaseCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
