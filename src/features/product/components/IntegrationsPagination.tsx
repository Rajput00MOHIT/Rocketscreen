'use client';

import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface IntegrationsPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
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

export function IntegrationsPagination({
  currentPage,
  totalPages,
  onPageChange,
}: IntegrationsPaginationProps) {
  const pages = buildPageList(currentPage, totalPages);

  return (
    <nav aria-label="Integrations pagination" className="pi-pagination">
      <button
        type="button"
        className="pi-page-nav-btn"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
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
              onClick={() => onPageChange(entry)}
              className={`pi-page-num-btn ${
                entry === currentPage ? 'is-active' : ''
              }`}
              aria-current={entry === currentPage ? 'page' : undefined}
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
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        <span>Next</span>
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </nav>
  );
}
