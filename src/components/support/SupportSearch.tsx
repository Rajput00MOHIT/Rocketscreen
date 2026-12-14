'use client';

import React, { useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Container } from '@/components/ui';
import { SUPPORT_SUGGESTED_KEYWORDS } from '@/data/support/supportCategories';
import { SupportSuggestions } from './SupportSuggestions';
import {
  SupportHeroIllustrations,
  SupportPlanetIllustration,
} from './SupportHeroIllustrations';

export interface SupportSearchProps {
  query?: string;
  onQueryChange?: (value: string) => void;
  onSearchSubmit?: (query: string) => void;
  suggestedKeywords?: readonly string[];
  onSuggestionSelect?: (keyword: string) => void;
  placeholder?: string;
  className?: string;
}

export function SupportSearch({
  query,
  onQueryChange,
  onSearchSubmit,
  suggestedKeywords = SUPPORT_SUGGESTED_KEYWORDS,
  onSuggestionSelect,
  placeholder = 'Search help articles — e.g. pair a Fire TV, Power BI, offline',
  className = '',
}: SupportSearchProps) {
  const [internalQuery, setInternalQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const currentQuery = query !== undefined ? query : internalQuery;

  const updateQuery = (value: string) => {
    if (query === undefined) {
      setInternalQuery(value);
    }
    onQueryChange?.(value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = currentQuery.trim();
    if (trimmed) {
      onSearchSubmit?.(trimmed);
    } else {
      inputRef.current?.focus();
    }
  };

  const handleSuggestionSelect = (keyword: string) => {
    updateQuery(keyword);
    onSuggestionSelect?.(keyword);
    inputRef.current?.focus();
  };

  return (
    <section
      aria-label="Knowledge Base Search"
      className={['support-search-section', className].filter(Boolean).join(' ')}
    >
      {/* Subtle pink/peach ambient glow behind the search panel */}
      <div className="support-search-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="support-search-stage">
          {/* Flight path (behind card) & Astronaut (overlapping bottom-left) */}
          <SupportHeroIllustrations />

          <div className="support-search-card">
            {/* Upper-right Planet (behind search input) */}
            <SupportPlanetIllustration />

            {/* Search Bar */}
            <form
              onSubmit={handleSubmit}
              className="support-search-form"
              role="search"
              aria-label="Search RocketScreens knowledge base"
            >
              <label htmlFor="support-kb-search" className="sr-only">
                Search Your Question
              </label>
              <div className="support-search-input-wrap">
                <input
                  ref={inputRef}
                  id="support-kb-search"
                  type="search"
                  value={currentQuery}
                  onChange={(e) => updateQuery(e.target.value)}
                  placeholder={placeholder}
                  className="support-search-input"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  className="support-search-submit-btn"
                  aria-label="Search knowledge base"
                >
                  <Search size={18} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </form>

            {/* Suggested Keyword Chips */}
            <SupportSuggestions
              keywords={suggestedKeywords}
              activeKeyword={currentQuery}
              onSelect={handleSuggestionSelect}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
