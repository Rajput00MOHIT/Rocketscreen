import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { SupportCategory } from '@/data/support/supportCategories';

export interface HelpCategoryCardProps {
  category: SupportCategory;
  href?: string;
  onSelect?: (category: SupportCategory) => void;
  className?: string;
}

export function HelpCategoryCard({
  category,
  href,
  onSelect,
  className = '',
}: HelpCategoryCardProps) {
  const cardClasses = ['help-category-card', className]
    .filter(Boolean)
    .join(' ');

  const innerContent = (
    <>
      <div className="help-category-card-text">
        <h3 className="help-category-card-title">{category.title}</h3>
        <p className="help-category-card-desc">{category.description}</p>
      </div>
      <span className="help-category-card-arrow" aria-hidden="true">
        <ArrowRight size={20} strokeWidth={1.8} />
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={cardClasses}
        aria-label={`${category.title}: ${category.description}`}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect?.(category)}
      className={cardClasses}
      aria-label={`${category.title}: ${category.description}`}
    >
      {innerContent}
    </button>
  );
}
