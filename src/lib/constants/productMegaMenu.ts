import type { StaticImageData } from 'next/image';
import { ROUTES } from './routes';

import playerTypesImg from '@/assets/product nav bar/player type.png';
import appIntegrationsImg from '@/assets/product nav bar/app integration.png';
import industriesImg from '@/assets/product nav bar/indusries.png';
import aboutRsImg from '@/assets/product nav bar/about rs.png';
import videoTutorialNavImg from '@/assets/resource nav/video tutorial.png';
import blogNavImg from '@/assets/resource nav/blog.png';
import knowledgeBaseNavImg from '@/assets/resource nav/knowledge base.png';

export interface ProductMegaMenuCard {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
}

export interface ProductMegaMenuImpact {
  sectionLabel: string;
  heading: string;
  description: string;
  stats: readonly {
    value: string;
    label: string;
  }[];
}

export const PRODUCT_MEGA_MENU_CARDS: readonly ProductMegaMenuCard[] = [
  {
    id: 'player-types',
    title: 'Player Types',
    description:
      'Display content seamlessly across Android, desktop, and web players.',
    ctaLabel: 'Explore Players',
    href: ROUTES.marketing.players,
    image: playerTypesImg,
    imageAlt: 'RocketScreens player types preview',
  },
  {
    id: 'app-integrations',
    title: '100+ App Integrations',
    description:
      'Connect 100+ apps to display your business content on any screen.',
    ctaLabel: 'Explore Integrations',
    href: ROUTES.marketing.productIntegrations,
    image: appIntegrationsImg,
    imageAlt: 'RocketScreens 100+ app integrations illustration',
  },
  {
    id: 'industries',
    title: 'Industries We Serve',
    description:
      'Smart digital signage solutions for businesses across every industry.',
    ctaLabel: 'Explore Industries',
    href: ROUTES.marketing.industries,
    image: industriesImg,
    imageAlt: 'Industries served by RocketScreens illustration',
  },
  {
    id: 'about-rocketscreens',
    title: 'About RocketScreens',
    description:
      'Discover how we make digital signage simple, smart, and accessible.',
    ctaLabel: 'Our Story',
    href: ROUTES.marketing.about,
    image: aboutRsImg,
    imageAlt: 'About RocketScreens display illustration',
  },
] as const;

export const RESOURCES_MEGA_MENU_CARDS: readonly ProductMegaMenuCard[] = [
  {
    id: 'video-tutorials',
    title: 'Video Tutorials',
    description:
      'Watch step-by-step tutorials to master digital signage with RocketScreens.',
    ctaLabel: 'Watch Tutorials',
    href: ROUTES.marketing.videoTutorials,
    image: videoTutorialNavImg,
    imageAlt: 'RocketScreens video tutorials on display',
  },
  {
    id: 'blog',
    title: 'Blog',
    description:
      'Explore digital signage tips, trends, and ideas to grow your business.',
    ctaLabel: 'Read Our Blog',
    href: ROUTES.marketing.blog,
    image: blogNavImg,
    imageAlt: 'RocketScreens blog and digital signage insights',
  },
  {
    id: 'knowledge-base',
    title: 'Knowledge Base',
    description:
      'Find guides and solutions for apps, integrations, and screen management.',
    ctaLabel: 'Explore Help Center',
    href: ROUTES.marketing.support,
    image: knowledgeBaseNavImg,
    imageAlt: 'RocketScreens knowledge base and support guides',
  },
] as const;

export const PRODUCT_MEGA_MENU_IMPACT: ProductMegaMenuImpact = {
  sectionLabel: 'OUR IMPACT',
  heading: '25+ years of industry experience',
  description: 'Trusted by 350+ happy clients across 30+ countries worldwide.',
  stats: [
    { value: '500+', label: 'Users' },
    { value: '350+', label: 'Satisfied Clients' },
  ],
} as const;
