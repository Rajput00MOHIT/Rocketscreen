'use client';

import React from 'react';
import { CategoryRow } from './CategoryRow';
import {
  INTEGRATION_CATEGORIES,
  IntegrationCategoryItem,
} from './integration-categories-data';
import './integration-categories.css';

export interface IntegrationCategoriesProps {
  headingLine1?: string;
  headingLine2?: string;
  categories?: readonly IntegrationCategoryItem[];
  className?: string;
}

export function IntegrationCategories({
  headingLine1 = 'Explore Integrations by',
  headingLine2 = 'Category',
  categories = INTEGRATION_CATEGORIES,
  className = '',
}: IntegrationCategoriesProps) {
  return (
    <section
      aria-label="Explore Integrations by Category"
      className={`integration-categories-section ${className}`.trim()}
      id="categories"
    >
      <div className="integration-categories-container">
        {/* Section Heading */}
        <div className="integration-categories-heading-wrapper">
          <h2 className="integration-categories-title">
            <span className="integration-categories-title-line">
              {headingLine1}
            </span>
            <span className="integration-categories-title-line">
              {headingLine2}
            </span>
          </h2>
        </div>

        {/* 6 Category Rows List */}
        <div
          className="integration-categories-list"
          role="region"
          aria-label="Integration Categories List"
        >
          {categories.map((category, index) => (
            <CategoryRow
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
