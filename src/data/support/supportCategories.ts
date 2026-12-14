import { ROUTES } from '@/lib/constants/routes';

/**
 * Typed data contract for a RocketScreens Support Portal help category.
 */
export interface SupportCategory {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon?: string;
  destinationRoute: string;
}

/**
 * Suggested search keywords for the Knowledge Base search panel.
 */
export const SUPPORT_SUGGESTED_KEYWORDS: readonly string[] = [
  'Pair a screen',
  'Connect Power BI',
  'Google Slides',
  'Offline playback',
  'Change screen orientation',
] as const;

/**
 * Five Help Categories routing to real RocketScreens destinations.
 */
export const SUPPORT_CATEGORIES: readonly SupportCategory[] = [
  {
    id: 'getting-started',
    title: 'Getting started',
    description:
      'Sign up, tour the dashboard and build your first channel.',
    slug: 'getting-started',
    destinationRoute: ROUTES.marketing.videoTutorials,
  },
  {
    id: 'integrations',
    title: 'Integrations',
    description:
      'Connect and troubleshoot apps like Power BI, Salesforce and Google.',
    slug: 'integrations',
    destinationRoute: ROUTES.marketing.productIntegrations,
  },
  {
    id: 'channels-content',
    title: 'Channels & content',
    description:
      'Uploads, playlists, scheduling and website display tips.',
    slug: 'channels-content',
    destinationRoute: ROUTES.marketing.resources,
  },
  {
    id: 'players-hardware',
    title: 'Players & hardware',
    description:
      'Pair Fire TV, Android, desktop and WebTV players; offline behaviour.',
    slug: 'players-hardware',
    destinationRoute: ROUTES.marketing.players,
  },
  {
    id: 'contact-support',
    title: 'Contact support',
    description:
      "Can't find it? Send us a ticket and we'll reply within one business day.",
    slug: 'contact-support',
    destinationRoute: ROUTES.marketing.contact,
  },
] as const;
