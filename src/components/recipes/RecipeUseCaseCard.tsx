import React from 'react';
import Image from 'next/image';
import type { RecipeCategoryItem } from '@/data/recipes';

export interface RecipeUseCaseCardProps {
  item: RecipeCategoryItem;
}

export function RecipeUseCaseCard({ item }: RecipeUseCaseCardProps) {
  return (
    <article className="recipes-space-card">
      <div className="recipes-space-card-body">
        <h3 className="recipes-space-card-title">{item.title}</h3>
        <p className="recipes-space-card-desc">{item.description}</p>
      </div>

      <div className="recipes-space-card-media">
        <Image
          src={item.image}
          alt={item.imageAlt}
          sizes="(max-width: 639px) 86vw, (max-width: 1023px) 42vw, 240px"
          className="recipes-space-card-img"
        />
      </div>
    </article>
  );
}
