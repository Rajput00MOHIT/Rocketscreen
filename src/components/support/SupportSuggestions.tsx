'use client';

import React from 'react';

export interface SupportSuggestionsProps {
  keywords?: readonly string[];
  activeKeyword?: string;
  onSelect?: (keyword: string) => void;
  className?: string;
}

export function SupportSuggestions({
  keywords = [],
  activeKeyword = '',
  onSelect = () => {},
  className = '',
}: SupportSuggestionsProps) {
  if (keywords.length === 0) {
    return null;
  }

  return (
    <div
      className={['support-suggestions', className].filter(Boolean).join(' ')}
      role="group"
      aria-label="Suggested search topics"
    >
      {keywords.map((keyword) => {
        const isSelected =
          activeKeyword.trim().toLowerCase() === keyword.toLowerCase();

        return (
          <button
            key={keyword}
            type="button"
            onClick={() => onSelect(keyword)}
            className={`support-suggestion-chip ${isSelected ? 'is-selected' : ''}`}
            aria-pressed={isSelected}
          >
            {keyword}
          </button>
        );
      })}
    </div>
  );
}
