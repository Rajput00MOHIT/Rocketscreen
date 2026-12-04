'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { BlogCategory } from '@/data/blog/blogData';

export interface BlogCategoryFilterProps {
  value: string;
  onChange: (category: string) => void;
  categories: BlogCategory[];
  placeholder?: string;
  className?: string;
}

export function BlogCategoryFilter({
  value,
  onChange,
  categories,
  placeholder = 'Select Categories',
  className = '',
}: BlogCategoryFilterProps) {
  const selectableCategories = categories.filter((cat) => cat !== 'All');

  return (
    <div
      className={['blog-category-wrapper', className].filter(Boolean).join(' ')}
    >
      <label htmlFor="blog-category-select" className="sr-only">
        Filter blog posts by category
      </label>
      <select
        id="blog-category-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`blog-category-select ${value !== 'All' ? 'has-value' : ''}`}
      >
        <option value="All">{placeholder}</option>
        {selectableCategories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <span className="blog-category-chevron" aria-hidden="true">
        <ChevronDown size={18} strokeWidth={1.8} />
      </span>
    </div>
  );
}
