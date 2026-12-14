'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, RotateCw, Search } from 'lucide-react';
import type { IntegrationCategory } from '../types/integrations';

export interface IntegrationsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: IntegrationCategory | 'All';
  onCategorySelect: (category: IntegrationCategory | 'All') => void;
  categories: readonly IntegrationCategory[];
  onReset: () => void;
}

export function IntegrationsToolbar({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategorySelect,
  categories,
  onReset,
}: IntegrationsToolbarProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDropdownOpen]);

  const handleSelect = (category: IntegrationCategory | 'All') => {
    onCategorySelect(category);
    setIsDropdownOpen(false);
  };

  const dropdownLabel =
    selectedCategory === 'All' ? 'Category' : selectedCategory;

  return (
    <div className="pi-toolbar">
      <div className="pi-search-wrap">
        <label htmlFor="pi-search-input" className="sr-only">
          Search Apps
        </label>
        <input
          id="pi-search-input"
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search apps — e.g. Power BI, Slack, weather"
          className="pi-search-input"
        />
        <Search
          size={18}
          strokeWidth={1.8}
          className="pi-search-icon"
          aria-hidden="true"
        />
      </div>

      <div className="pi-toolbar-controls">
        <div ref={dropdownRef} className="pi-filter-wrap">
          <button
            type="button"
            id="pi-filter-select"
            aria-haspopup="listbox"
            aria-expanded={isDropdownOpen}
            aria-label="Filter integrations by category"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className={`pi-filter-trigger ${
              selectedCategory !== 'All' ? 'has-value' : ''
            } ${isDropdownOpen ? 'is-open' : ''}`}
          >
            <span className="pi-filter-trigger-text">{dropdownLabel}</span>
            <ChevronDown
              size={16}
              strokeWidth={1.8}
              className={`pi-filter-chevron ${isDropdownOpen ? 'is-open' : ''}`}
              aria-hidden="true"
            />
          </button>

          {isDropdownOpen && (
            <ul
              role="listbox"
              aria-labelledby="pi-filter-select"
              className="pi-filter-menu"
            >
              <li
                role="option"
                aria-selected={selectedCategory === 'All'}
                onClick={() => handleSelect('All')}
                className={`pi-filter-option ${
                  selectedCategory === 'All' ? 'is-selected' : ''
                }`}
              >
                All Categories
              </li>
              {categories.map((category) => (
                <li
                  key={category}
                  role="option"
                  aria-selected={selectedCategory === category}
                  onClick={() => handleSelect(category)}
                  className={`pi-filter-option ${
                    selectedCategory === category ? 'is-selected' : ''
                  }`}
                >
                  {category}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setIsDropdownOpen(false);
            onReset();
          }}
          aria-label="Reset search and filters"
          title="Reset filters"
          className="pi-reset-btn"
        >
          <RotateCw size={17} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
