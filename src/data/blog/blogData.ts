import type { StaticImageData } from 'next/image';
import blogCardImg from '@/assets/blog/blog card.png';
import businessDataImg from '@/assets/resources/images/blog/business-data-visibility.png';
import teamCommImg from '@/assets/resources/images/blog/team-communication.png';

/**
 * Blog category union type.
 * Prepared for future category filtering and CMS/API integration.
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
  'Communications',
  'Digital Signage',
  'Product Updates',
  'Integrations',
  'Customer Stories',
];

/**
 * Blog posts collection.
 * Structured for CMS/API replacement while providing realistic initial entries.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    slug: 'best-novisign-alternatives-digital-signage-platforms',
    title: 'Best NoviSign Alternatives: 9 Digital Signage Platforms Compared',
    category: 'Communications',
    publishedAt: 'December 1, 2026',
    excerpt:
      'If you are evaluating a NoviSign alternative, you are likely weighing cost per screen, security controls, integration depth or how well the platform...',
    thumbnail: blogCardImg,
    featuredImage: blogCardImg,
    content: '',
    readTime: '7 min read',
  },
  {
    id: 'blog-2',
    slug: 'complete-guide-to-digital-signage-control',
    title: 'The Complete Guide to Digital Signage Control',
    category: 'Communications',
    publishedAt: 'October 8, 2026',
    excerpt:
      'Digital signage control is the backbone of any successful screen network. Whether you manage five screens across a single office or five thousand...',
    thumbnail: businessDataImg,
    featuredImage: businessDataImg,
    content: '',
    readTime: '6 min read',
  },
  {
    id: 'blog-3',
    slug: 'rise-vision-alternatives-digital-signage-platform-2026',
    title: 'Rise Vision Alternatives: How to Choose the Right Digital Signage Platform in 2026',
    category: 'Communications',
    publishedAt: 'November 16, 2026',
    excerpt:
      'Teams search for Rise Vision alternatives when their screen network grows past what it was first set up to do. Rise Vision is a well-regarded cloud...',
    thumbnail: teamCommImg,
    featuredImage: teamCommImg,
    content: '',
    readTime: '8 min read',
  },
  {
    id: 'blog-4',
    slug: 'how-live-dashboards-improve-team-alignment',
    title: 'How Live Business Dashboards Improve Workplace Visibility',
    category: 'Integrations',
    publishedAt: 'September 24, 2026',
    excerpt:
      'Connecting Power BI, Tableau, and Salesforce dashboards to office TVs keeps every department aligned on real-time goals without manual exports...',
    thumbnail: businessDataImg,
    featuredImage: businessDataImg,
    content: '',
    readTime: '5 min read',
  },
  {
    id: 'blog-5',
    slug: 'centralized-screen-scheduling-for-multi-site-teams',
    title: 'Centralized Screen Scheduling for Multi-Site Operations',
    category: 'Digital Signage',
    publishedAt: 'September 10, 2026',
    excerpt:
      'Managing regional announcements, safety alerts, and shift updates from a single dashboard saves hours each week and eliminates stale displays...',
    thumbnail: blogCardImg,
    featuredImage: blogCardImg,
    content: '',
    readTime: '5 min read',
  },
  {
    id: 'blog-6',
    slug: 'internal-communications-on-digital-displays',
    title: 'Designing High-Impact Internal Communications for Office Screens',
    category: 'Communications',
    publishedAt: 'August 28, 2026',
    excerpt:
      'From breakroom announcements to executive KPI walls, learn how clear typography and scheduled rotations keep hybrid and onsite teams engaged...',
    thumbnail: teamCommImg,
    featuredImage: teamCommImg,
    content: '',
    readTime: '4 min read',
  },
  {
    id: 'blog-7',
    slug: 'rocketscreens-player-update-faster-sync',
    title: 'Product Update: Faster Offline Caching and Instant Channel Sync',
    category: 'Product Updates',
    publishedAt: 'August 14, 2026',
    excerpt:
      'Our latest player release brings near-instant channel updates, resilient offline playback, and streamlined device health monitoring across fleets...',
    thumbnail: blogCardImg,
    featuredImage: blogCardImg,
    content: '',
    readTime: '4 min read',
  },
  {
    id: 'blog-8',
    slug: 'manufacturing-floor-kpi-screens-case-study',
    title: 'How Operations Teams Track Live Production Metrics on the Floor',
    category: 'Customer Stories',
    publishedAt: 'July 30, 2026',
    excerpt:
      'See how multi-plant manufacturing leaders use RocketScreens to broadcast real-time throughput, quality alerts, and safety milestones...',
    thumbnail: businessDataImg,
    featuredImage: businessDataImg,
    content: '',
    readTime: '6 min read',
  },
  {
    id: 'blog-9',
    slug: 'connecting-google-workspace-and-slack-to-screens',
    title: 'Connecting Google Workspace and Slack Announcements to Digital Displays',
    category: 'Integrations',
    publishedAt: 'July 12, 2026',
    excerpt:
      'Turn everyday Slack highlights, Google Slides decks, and calendar schedules into automated screen playlists with zero manual upkeep...',
    thumbnail: teamCommImg,
    featuredImage: teamCommImg,
    content: '',
    readTime: '5 min read',
  },
];
