'use client';

import React, { useMemo, useState } from 'react';
import { Container } from '@/components/ui';
import {
  INTEGRATION_APPS,
  INTEGRATION_CATEGORIES,
} from '../data/integrations-data';
import type { IntegrationCategory } from '../types/integrations';
import { IntegrationCard } from './IntegrationCard';
import { IntegrationsToolbar } from './IntegrationsToolbar';
import { IntegrationsPagination } from './IntegrationsPagination';
import './product-integrations-directory.css';

const ITEMS_PER_PAGE = 10;

export interface ProductIntegrationsDirectoryProps {
  headingLine1?: string;
  headingLine2?: string;
}

export function ProductIntegrationsDirectory({
  headingLine1 = 'Find an app',
  headingLine2 = '',
}: ProductIntegrationsDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    IntegrationCategory | 'All'
  >('All');
  const [currentPage, setCurrentPage] = useState(1);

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

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategorySelect = (category: IntegrationCategory | 'All') => {
    setSelectedCategory((prev) => (prev === category ? 'All' : category));
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setCurrentPage(1);
  };

  return (
    <section
      aria-label="Apps & Integrations Directory"
      className="pi-dir-section"
    >
      <Container size="xl">
        <div className="pi-dir-inner">
          <h2 className="pi-dir-heading">
            <span className="pi-dir-heading-line">{headingLine1}</span>
            {headingLine2 && (
              <span className="pi-dir-heading-line">{headingLine2}</span>
            )}
          </h2>

          <IntegrationsToolbar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            selectedCategory={selectedCategory}
            onCategorySelect={handleCategorySelect}
            categories={INTEGRATION_CATEGORIES}
            onReset={handleReset}
          />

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

          {filteredApps.length > 0 && (
            <IntegrationsPagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </Container>
    </section>
  );
}
