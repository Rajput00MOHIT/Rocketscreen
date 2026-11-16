'use client';

import React, { useState, useMemo } from 'react';
import { IntegrationCard } from '../IntegrationCard';
import {
  INTEGRATION_FILTER_CATEGORIES,
  INTEGRATION_CARDS_DATA,
  IntegrationCategory,
} from './integration-data';
import './explore-integrations.css';

export interface ExploreIntegrationsProps {
  className?: string;
  defaultCategory?: IntegrationCategory;
}

export function ExploreIntegrations({
  className = '',
  defaultCategory = 'All',
}: ExploreIntegrationsProps) {
  const [activeCategory, setActiveCategory] = useState<IntegrationCategory>(defaultCategory);

  const filteredIntegrations = useMemo(() => {
    if (activeCategory === 'All') {
      return INTEGRATION_CARDS_DATA;
    }
    return INTEGRATION_CARDS_DATA.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="explore-integrations"
      className={['explore-integrations-section', className].filter(Boolean).join(' ')}
      aria-labelledby="explore-integrations-title"
    >
      <div className="explore-integrations-container">
        {/* Section Heading */}
        <div className="explore-integrations-header">
          <h2 id="explore-integrations-title" className="explore-integrations-title">
            Explore Our Integrations
          </h2>
        </div>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter integrations by category"
          className="explore-integrations-filters"
        >
          {INTEGRATION_FILTER_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`explore-integrations-filter-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Integrations Grid / Empty State */}
        <div
          className="explore-integrations-grid"
          role="region"
          aria-live="polite"
          aria-label={`${activeCategory} integrations list`}
        >
          {filteredIntegrations.length > 0 ? (
            filteredIntegrations.map((item, index) => (
              <div
                key={item.id}
                className="explore-integrations-card-wrapper"
                style={{
                  animationDelay: `${index * 35}ms`,
                }}
              >
                <IntegrationCard item={item} />
              </div>
            ))
          ) : (
            <div className="explore-integrations-empty">
              <div className="explore-integrations-empty-icon" aria-hidden="true">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h3 className="explore-integrations-empty-title">No integrations found</h3>
              <p className="explore-integrations-empty-text">
                We are actively expanding our integration ecosystem. Social media integrations
                are scheduled for upcoming releases.
              </p>
              <button
                type="button"
                className="explore-integrations-empty-btn"
                onClick={() => setActiveCategory('All')}
              >
                View all integrations
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
