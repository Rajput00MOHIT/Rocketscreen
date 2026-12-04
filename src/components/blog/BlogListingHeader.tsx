import type { BlogCategory } from '@/data/blog/blogData';

export interface BlogListingHeaderProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  selectedCategory?: BlogCategory | string;
  onCategoryChange?: (category: BlogCategory | string) => void;
  categories?: BlogCategory[];
  className?: string;
}

/**
 * Architectural placeholder for the Blog Listing Header (heading, search, category filter).
 * Visual UI will be implemented in a subsequent step.
 */
export function BlogListingHeader(_props: BlogListingHeaderProps) {
  return null;
}
