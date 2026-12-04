import type { BlogPost } from '@/data/blog/blogData';

export interface BlogCardProps {
  post: BlogPost;
  className?: string;
}

/**
 * Architectural placeholder for an individual Blog Card.
 * Visual UI will be implemented in a subsequent step.
 */
export function BlogCard(_props: BlogCardProps) {
  return null;
}
