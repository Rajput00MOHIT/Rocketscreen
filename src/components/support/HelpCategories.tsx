'use client';

import React from 'react';
import { Container } from '@/components/ui';
import {
  SUPPORT_CATEGORIES,
  type SupportCategory,
} from '@/data/support/supportCategories';
import { SupportIllustration } from './SupportIllustration';
import { HelpCategoryCard } from './HelpCategoryCard';
import './help-categories.css';

export interface HelpCategoriesProps {
  heading?: string;
  categories?: readonly SupportCategory[];
  onCategorySelect?: (category: SupportCategory) => void;
  className?: string;
}

export function HelpCategories({
  heading = 'Browse by topic',
  categories = SUPPORT_CATEGORIES,
  onCategorySelect,
  className = '',
}: HelpCategoriesProps) {
  return (
    <section
      aria-label="Help Categories"
      className={['help-categories-section', className]
        .filter(Boolean)
        .join(' ')}
    >
      <Container size="xl">
        <h2 className="help-categories-heading">{heading}</h2>

        <div className="help-categories-grid">
          <SupportIllustration />

          <div className="help-categories-list">
            {categories.map((category) => (
              <HelpCategoryCard
                key={category.id}
                category={category}
                href={category.destinationRoute}
                onSelect={onCategorySelect}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
