import type { StaticImageData } from 'next/image';
import crawledPosts from './crawledBlogPosts.json';

/**
 * Blog category union type.
 * Prepared for category filtering and CMS/API integration.
 */
export type BlogCategory =
  | 'All'
  | 'Communications'
  | 'Digital Signage'
  | 'Product Updates'
  | 'Integrations'
  | 'Customer Stories';

/**
 * Typed data contract for a RocketScreens blog article.
 */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: Exclude<BlogCategory, 'All'> | string;
  publishedAt: string;
  excerpt: string;
  thumbnail?: StaticImageData | string;
  featuredImage?: StaticImageData | string;
  content: string;
  readTime?: string;
  author?: string;
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
}

/**
 * Available blog filter categories.
 */
export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Communications',
  'Digital Signage',
  'Product Updates',
  'Integrations',
  'Customer Stories',
];

/**
 * Complete crawled RocketScreens blog collection (212 articles)
 * paired with unique, topic-specific 3:2 WebP banners.
 */
export const BLOG_POSTS: BlogPost[] = crawledPosts as BlogPost[];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
