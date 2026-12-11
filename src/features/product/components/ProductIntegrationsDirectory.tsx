'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  RotateCw,
  Search,
} from 'lucide-react';
import { Container } from '@/components/ui';
import {
  INTEGRATION_APPS,
  INTEGRATION_CATEGORIES,
} from '../data/integrations-data';
import type { IntegrationCategory } from '../types/integrations';
import { IntegrationCard } from './IntegrationCard';
import './product-integrations-directory.css';

const ITEMS_PER_PAGE = 10;

export interface ProductIntegrationsDirectoryProps {
  headingLine1?: string;
  headingLine2?: string;
}

function buildPageList(
  currentPage: number,
  totalPages: number
): (number | 'ellipsis')[] {
  if (totalPages <= 6) {
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];

  if (currentPage > 3) {
    pages.push('ellipsis');
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  for (let p = start; p <= end; p++) {
    pages.push(p);
  }

  if (currentPage < totalPages - 2) {
    pages.push('ellipsis');
  }

  pages.push(totalPages);
  return pages;
}

export function ProductIntegrationsDirectory({
  headingLine1 = 'Everything You Need, All in',
  headingLine2 = 'One Place',
}: ProductIntegrationsDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    IntegrationCategory | 'All'
  >('All');
  const [currentPage, setCurrentPage] = useState(1);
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

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return INTEGRATION_APPS.filter((app) => {
      const matchesCategory =
        selectedCategory === 'All' || app.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        app.name.toLowerCase().includes(query) ||
        app.description.toLowerCase().includes(query) ||
        app.category.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredApps.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const paginatedApps = useMemo(() => {
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredApps.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredApps, safePage]);

  const pages = buildPageList(safePage, totalPages);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategorySelect = (category: IntegrationCategory | 'All') => {
    setSelectedCategory((prev) => (prev === category ? 'All' : category));
    setCurrentPage(1);
    setIsDropdownOpen(false);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setCurrentPage(1);
    setIsDropdownOpen(false);
  };

  const dropdownLabel =
    selectedCategory === 'All' ? 'Filter By' : selectedCategory;

  return (
    <section
      aria-label="Apps & Integrations Directory"
      className="pi-dir-section"
    >
      <Container size="xl">
        <div className="pi-dir-inner">
          <h2 className="pi-dir-heading">
            <span className="pi-dir-heading-line">{headingLine1}</span>
            <span className="pi-dir-heading-line">{headingLine2}</span>
          </h2>

          {/* Search & Filter Toolbar */}
          <div className="pi-toolbar">
            <div className="pi-search-wrap">
              <label htmlFor="pi-search-input" className="sr-only">
                Search Apps
              </label>
              <input
                id="pi-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search Apps"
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
                  <span className="pi-filter-trigger-text">
                    {dropdownLabel}
                  </span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.8}
                    className={`pi-filter-chevron ${
                      isDropdownOpen ? 'is-open' : ''
                    }`}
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
                      onClick={() => handleCategorySelect('All')}
                      className={`pi-filter-option ${
                        selectedCategory === 'All' ? 'is-selected' : ''
                      }`}
                    >
                      All Categories
                    </li>
                    {INTEGRATION_CATEGORIES.map((category) => (
                      <li
                        key={category}
                        role="option"
                        aria-selected={selectedCategory === category}
                        onClick={() => handleCategorySelect(category)}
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
                onClick={handleReset}
                aria-label="Reset search and filters"
                title="Reset filters"
                className="pi-reset-btn"
              >
                <RotateCw size={17} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* 5-Column Integration Cards Grid */}
          {paginatedApps.length > 0 ? (
            <div className="pi-grid">
              {paginatedApps.map((app) => (
                <IntegrationCard key={app.id} app={app} />
              ))}
            </div>
          ) : (
            <div className="pi-empty-state" role="status">
              <p className="pi-empty-title">No matching integrations found</p>
              <p className="pi-empty-desc">
                Try adjusting your search query or resetting the category filter.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="pi-empty-reset-btn"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {filteredApps.length > 0 && (
            <nav
              aria-label="Integrations pagination"
              className="pi-pagination"
            >
              <button
                type="button"
                className="pi-page-nav-btn"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage(safePage - 1)}
                aria-label="Previous page"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div className="pi-page-numbers">
                {pages.map((entry, idx) =>
                  entry === 'ellipsis' ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="pi-page-ellipsis"
                      aria-hidden="true"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={entry}
                      type="button"
                      onClick={() => setCurrentPage(entry)}
                      className={`pi-page-num-btn ${
                        entry === safePage ? 'is-active' : ''
                      }`}
                      aria-current={entry === safePage ? 'page' : undefined}
                      aria-label={`Page ${entry}`}
                    >
                      {entry}
                    </button>
                  )
                )}
              </div>

              <button
                type="button"
                className="pi-page-nav-btn"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage(safePage + 1)}
                aria-label="Next page"
              >
                <span>Next</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </nav>
          )}
        </div>
      </Container>
    </section>
  );
}
