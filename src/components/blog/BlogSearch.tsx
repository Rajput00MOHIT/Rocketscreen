'use client';

import React from 'react';
import { Search } from 'lucide-react';

export interface BlogSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function BlogSearch({
  value,
  onChange,
  placeholder = 'Search',
  className = '',
}: BlogSearchProps) {
  return (
    <div className={['blog-search-wrapper', className].filter(Boolean).join(' ')}>
      <label htmlFor="blog-search-input" className="sr-only">
        Search blog posts
      </label>
      <input
        id="blog-search-input"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="blog-search-input"
        autoComplete="off"
      />
      <span className="blog-search-icon" aria-hidden="true">
        <Search size={18} strokeWidth={1.8} />
      </span>
    </div>
  );
}
