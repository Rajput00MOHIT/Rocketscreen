'use client';

import React, { useMemo, useState } from 'react';
import { Container } from '@/components/ui';
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
  type BlogPost,
} from '@/data/blog/blogData';
import { BlogListingHeader } from './BlogListingHeader';
import { BlogGrid } from './BlogGrid';
import { BlogPagination } from './BlogPagination';
import './blog-listing.css';

const POSTS_PER_PAGE = 6;

export interface BlogListingSectionProps {
  posts?: BlogPost[];
  categories?: BlogCategory[];
  className?: string;
}

export function BlogListingSection({
  posts = BLOG_POSTS,
  categories = BLOG_CATEGORIES,
  className = '',
}: BlogListingSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      return (
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
      );
    });
  }, [posts, searchQuery, selectedCategory]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedPosts = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, safeCurrentPage]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setCurrentPage(1);
  };

  return (
    <section
      aria-label="RocketScreens Insights"
      className={['blog-listing-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        <BlogListingHeader
          title="RocketScreens Insights"
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categories={categories}
        />

        <BlogGrid
          posts={paginatedPosts}
          onResetFilters={handleResetFilters}
        />

        {filteredPosts.length > 0 && (
          <BlogPagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </Container>
    </section>
  );
}
