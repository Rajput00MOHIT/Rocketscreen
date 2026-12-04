'use client';

import React from 'react';
import type { BlogCategory } from '@/data/blog/blogData';
import { BlogSearch } from './BlogSearch';
import { BlogCategoryFilter } from './BlogCategoryFilter';

export interface BlogListingHeaderProps {
  title?: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  selectedCategory?: BlogCategory | string;
  onCategoryChange?: (category: string) => void;
  categories?: BlogCategory[];
  className?: string;
}

export function BlogListingHeader({
  title = 'RocketScreens Insights',
  searchQuery = '',
  onSearchChange = () => {},
  selectedCategory = 'All',
  onCategoryChange = () => {},
  categories = [],
  className = '',
}: BlogListingHeaderProps) {
  return (
    <header
      className={['blog-listing-header', className].filter(Boolean).join(' ')}
    >
      <h2 className="blog-listing-title">{title}</h2>

      <div className="blog-filter-row">
        <BlogSearch value={searchQuery} onChange={onSearchChange} />
        <BlogCategoryFilter
          value={selectedCategory}
          onChange={onCategoryChange}
          categories={categories}
        />
      </div>
    </header>
  );
}
