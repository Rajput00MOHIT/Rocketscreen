/**
 * Centralized Route Map for Marketing and Application
 */

export const ROUTES = {
  marketing: {
    home: '/',
    product: '/product',
    players: '/product/players',
    productIntegrations: '/product/integrations',
    threePlayers: '/product/three-players',
    features: '/features',
    solutions: '/solutions',
    industries: '/industries',
    recipes: '/recipes',
    integrations: '/integrations',
    integrationDetail: (slug: string) => `/integrations/${slug}`,
    pricing: '/pricing',
    resources: '/resources',
    videoTutorials: '/resources/video-tutorials',
    blog: '/blog',
    caseStudies: '/case-studies',
    caseStudyDetail: (slug: string) => `/case-studies/${slug}`,
    support: '/support',
    about: '/about',
    contact: '/contact',
    faq: '/faq',
  },
  app: {
    dashboard: '/app',
    screens: '/app/screens',
    players: '/app/players',
    channels: '/app/channels',
    content: '/app/content',
    playlists: '/app/playlists',
    scheduling: '/app/scheduling',
    analytics: '/app/analytics',
    organizations: '/app/organizations',
    settings: '/app/settings',
    billing: '/app/settings/billing',
  },
} as const;

export type AppRoute = typeof ROUTES;
