import type { StaticImageData } from 'next/image';

/**
 * Blog category union type.
 * Prepared for future category filtering and CMS/API integration.
 */
export type BlogCategory =
  | 'All'
  | 'Digital Signage'
  | 'Communication'
  | 'Product Updates'
  | 'Integrations'
  | 'Customer Stories';

/**
 * Typed data contract for a RocketScreens blog article.
 * Designed for seamless future CMS / API hydration.
 */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'All'> | string;
  publishedAt: string;
  excerpt: string;
  thumbnail: StaticImageData | string;
  featuredImage: StaticImageData | string;
  content: string;
  readTime?: string;
}

/**
 * Available blog filter categories.
 */
export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Digital Signage',
  'Communication',
  'Product Updates',
  'Integrations',
  'Customer Stories',
];

/**
 * Blog posts collection.
 * Intentionally empty during Page Setup phase; will be populated in subsequent steps or via CMS/API.
 */
export const BLOG_POSTS: BlogPost[] = [];
