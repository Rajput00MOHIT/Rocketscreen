'use client';

import React, { useMemo, useState } from 'react';
import { Container } from '@/components/ui';
import { TutorialCard } from '../TutorialCard';
import { TutorialPagination } from '../TutorialPagination';
import { VideoPlayerModal } from '../VideoPlayerModal';
import {
  TUTORIAL_FILTER_CATEGORIES,
  VIDEO_TUTORIALS_DATA,
  TutorialCategory,
  VideoTutorialItem,
} from './tutorials-data';
import './tutorial-directory.css';

const PAGE_SIZE = 4;

export interface TutorialDirectoryProps {
  heading?: string;
  tutorials?: readonly VideoTutorialItem[];
  className?: string;
}

export function TutorialDirectory({
  heading = 'Explore Our Integrations',
  tutorials = VIDEO_TUTORIALS_DATA,
  className = '',
}: TutorialDirectoryProps) {
  const [activeCategory, setActiveCategory] = useState<TutorialCategory>('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTutorial, setSelectedTutorial] =
    useState<VideoTutorialItem | null>(null);

  const publishedTutorials = useMemo(
    () =>
      tutorials
        .filter((item) => item.isPublished)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [tutorials]
  );

  const filteredTutorials = useMemo(() => {
    if (activeCategory === 'All') {
      return publishedTutorials;
    }
    return publishedTutorials.filter(
      (item) => item.category === activeCategory
    );
  }, [publishedTutorials, activeCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTutorials.length / PAGE_SIZE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedTutorials = useMemo(() => {
    const start = (safeCurrentPage - 1) * PAGE_SIZE;
    return filteredTutorials.slice(start, start + PAGE_SIZE);
  }, [filteredTutorials, safeCurrentPage]);

  const handleCategorySelect = (category: TutorialCategory) => {
    setActiveCategory(category);
    setCurrentPage(1);
  };

  return (
    <section
      id="explore-tutorials"
      aria-labelledby="vt-directory-heading"
      className={['vt-directory-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className="vt-directory-header">
          <h2 id="vt-directory-heading" className="vt-directory-heading">
            {heading}
          </h2>
        </div>

        {/* Category Filter Pills */}
        <div className="vt-filters-scroll">
          <div
            role="group"
            aria-label="Filter video tutorials by category"
            className="vt-filters-list"
          >
            {TUTORIAL_FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategorySelect(category)}
                  className={`vt-filter-pill ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tutorial Grid / Empty State */}
        <div
          className={`vt-grid ${paginatedTutorials.length > 1 ? 'has-multiple' : ''}`}
          role="region"
          aria-live="polite"
          aria-label={`${activeCategory} video tutorials`}
        >
          {paginatedTutorials.length > 0 ? (
            paginatedTutorials.map((tutorial) => (
              <TutorialCard
                key={tutorial.id}
                tutorial={tutorial}
                onSelect={setSelectedTutorial}
              />
            ))
          ) : (
            <div className="vt-empty">
              <h3 className="vt-empty-title">No tutorials available</h3>
              <p className="vt-empty-text">
                There are no published tutorials in the {activeCategory} category
                yet.
              </p>
              <button
                type="button"
                onClick={() => handleCategorySelect('All')}
                className="vt-empty-btn"
              >
                View all tutorials
              </button>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredTutorials.length > 0 && (
          <TutorialPagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </Container>

      {/* Video Player Modal */}
      <VideoPlayerModal
        tutorial={selectedTutorial}
        onClose={() => setSelectedTutorial(null)}
      />
    </section>
  );
}
