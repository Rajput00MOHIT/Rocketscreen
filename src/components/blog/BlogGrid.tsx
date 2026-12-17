import React from 'react';
import type { BlogPost } from '@/data/blog/blogData';
import { BlogCard } from './BlogCard';

export interface BlogGridProps {
  posts: BlogPost[];
  onResetFilters?: () => void;
  className?: string;
}

export function BlogGrid({
  posts,
  onResetFilters,
  className = '',
}: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <div className="blog-empty" role="status">
        <h3 className="blog-empty-title">No matching articles found</h3>
        <p className="blog-empty-text">
          Try adjusting your search keywords or selecting a different category.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="blog-empty-btn"
          >
            View all articles
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={['blog-grid', className].filter(Boolean).join(' ')}>
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} href={`/blog/${post.slug}`} />
      ))}
    </div>
  );
}
