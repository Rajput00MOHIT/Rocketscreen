import type { CmsPageEntry } from './types';

export const DEFAULT_CMS_PAGES: CmsPageEntry[] = [
  {
    slug: 'home',
    title: 'Home Page',
    route: '/',
    sections: [
      {
        id: 'hero',
        name: '1. Hero Section',
        heading: 'Digital Signage Software That Brings Your Business Into Focus',
        subheading: 'RocketScreens Platform',
        description:
          'Display live dashboards, announcements, and company updates on any TV screen in minutes.',
        ctaLabel: 'Start Free Trial',
        ctaHref: '/free-trial',
        assetUrl: '/videos/rocketscreen .mp4',
      },
      {
        id: 'problem-solution',
        name: '2. Problem & Solution',
        heading: 'Turn Scattered Information Into One Clear View',
        description:
          'Connect Power BI, Salesforce, Google Drive, and 80+ apps to workplace displays without manual updates.',
      },
      {
        id: 'free-trial-banner',
        name: '3. Free Trial Banner',
        heading: 'Start Your Free Trial',
        subheading: '14 days free',
        description: 'No credit card required.',
        ctaLabel: 'Start Free Trial',
        ctaHref: '/free-trial',
      },
    ],
  },
  {
    slug: 'product',
    title: 'Product Overview',
    route: '/product',
    sections: [
      {
        id: 'hero',
        name: '1. Product Hero',
        heading: 'One Platform to Manage Every Screen',
        description:
          'Create channels, schedule content, and manage players across every office or location.',
        ctaLabel: 'Book a Demo',
        ctaHref: '/book-a-demo',
      },
      {
        id: 'players',
        name: '2. Player Types',
        heading: 'Works on Any Screen or Player',
        description:
          'Run RocketScreens on Android, Fire TV, desktop players, or any browser with WebTV.',
        ctaLabel: 'Explore Players',
        ctaHref: '/product/players',
      },
    ],
  },
  {
    slug: 'solutions',
    title: 'Solutions Page',
    route: '/solutions',
    sections: [
      {
        id: 'hero',
        name: '1. Solutions Hero',
        heading: 'Digital Signage Built for Every Team',
        description:
          'Keep Sales, IT, Operations, Marketing, and Customer Support aligned with real-time screen visibility.',
        ctaLabel: 'Book a Demo',
        ctaHref: '/book-a-demo',
      },
    ],
  },
  {
    slug: 'industries',
    title: 'Industries Page',
    route: '/industries',
    sections: [
      {
        id: 'hero',
        name: '1. Industries Hero',
        heading: 'One Platform. Every Industry.',
        subheading: 'Industries',
        description:
          'Simplify communication and engage every audience with smarter digital signage.',
      },
      {
        id: 'smart-screens',
        name: '2. Smart Screens for Every Space',
        heading: 'Smart Screens for Every Space',
        description:
          'Corporate, Education, Entertainment, Healthcare, Hospitality, Personal Use, Retail, and Small Businesses.',
      },
    ],
  },
  {
    slug: 'recipes',
    title: 'Recipes Page',
    route: '/recipes',
    sections: [
      {
        id: 'hero',
        name: '1. Recipes Hero',
        heading: 'Make Every Screen More Meaningful',
        subheading: 'Recipes',
        description:
          'Discover smart content ideas and ready-to-use screen combinations for every business need.',
      },
      {
        id: 'about-recipes',
        name: '2. About Recipes',
        heading: 'Find the Right Recipe for Your Screens',
        description:
          'Explore practical content combinations designed for different teams, business goals, and audiences.',
      },
    ],
  },
  {
    slug: 'about',
    title: 'About Page',
    route: '/about',
    sections: [
      {
        id: 'hero',
        name: '1. About Hero',
        heading: 'Making Digital Signage Simple, Smart & Accessible',
        description:
          'Trusted by 350+ happy clients across 30+ countries worldwide.',
      },
      {
        id: 'mission-vision',
        name: '2. Mission & Vision',
        heading: 'Our Mission & Vision',
        description:
          'Empowering teams everywhere to turn unused screens into clear, real-time communication hubs.',
      },
    ],
  },
  {
    slug: 'resources',
    title: 'Resources & Support',
    route: '/resources',
    sections: [
      {
        id: 'hero',
        name: '1. Resources Hero',
        heading: 'Learn How to Get More From Every Screen',
        description:
          'Explore video tutorials, guides, and customer stories.',
        ctaLabel: 'Watch Tutorials',
        ctaHref: '/resources/video-tutorials',
      },
    ],
  },
];
