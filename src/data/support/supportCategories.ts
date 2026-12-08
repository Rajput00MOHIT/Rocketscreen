/**
 * Typed data contract for a RocketScreens Support Portal help category.
 * Designed for future knowledge-base and ticketing integration.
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
  'Pairing a screen',
  'Power BI',
  'Google Slides',
  'Offline Modes',
] as const;

/**
 * Five Help Categories matching Rocketscreen Support Design.pdf.
 */
export const SUPPORT_CATEGORIES: readonly SupportCategory[] = [
  {
    id: 'general',
    title: 'General',
    description: 'General questions about RocketScreens.',
    slug: 'general',
    destinationRoute: '/support/general',
  },
  {
    id: 'integrations',
    title: 'Integrations',
    description: 'Connect apps and platforms.',
    slug: 'integrations',
    destinationRoute: '/support/integrations',
  },
  {
    id: 'apps',
    title: 'Apps',
    description: 'Configure your app settings easily.',
    slug: 'apps',
    destinationRoute: '/support/apps',
  },
  {
    id: 'hardware',
    title: 'Hardware',
    description: 'Get help with your hardware.',
    slug: 'hardware',
    destinationRoute: '/support/hardware',
  },
  {
    id: 'submit-a-ticket',
    title: 'Submit a Ticket',
    description: 'Click here to submit a ticket.',
    slug: 'submit-a-ticket',
    destinationRoute: '/support/submit-ticket',
  },
] as const;
