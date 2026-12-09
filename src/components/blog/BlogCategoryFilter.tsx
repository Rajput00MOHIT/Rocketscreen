'use client';

import React, { useEffect, useRef, useState } from 'react';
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
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectableCategories = categories.filter((cat) => cat !== 'All');
  const hasSelection = value !== 'All' && value !== '';
  const displayLabel = hasSelection ? value : placeholder;

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (category: string) => {
    const nextValue = value === category ? 'All' : category;
    onChange(nextValue);
    setIsOpen(false);
  };

  return (
    <div
      ref={wrapperRef}
      className={['blog-category-wrapper', className].filter(Boolean).join(' ')}
    >
      <button
        type="button"
        id="blog-category-select"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Filter blog posts by category"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`blog-category-trigger ${hasSelection ? 'has-value' : ''} ${
          isOpen ? 'is-open' : ''
        }`}
      >
        <span className="blog-category-trigger-text">{displayLabel}</span>
        <span
          className={`blog-category-chevron ${isOpen ? 'is-open' : ''}`}
          aria-hidden="true"
        >
          <ChevronDown size={18} strokeWidth={1.8} />
        </span>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-labelledby="blog-category-select"
          className="blog-category-menu"
        >
          {selectableCategories.map((category) => {
            const isSelected = value === category;

            return (
              <li key={category} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(category)}
                  className={`blog-category-option ${
                    isSelected ? 'is-selected' : ''
                  }`}
                >
                  {category}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
