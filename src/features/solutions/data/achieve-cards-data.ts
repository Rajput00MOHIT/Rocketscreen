import { StaticImageData } from 'next/image';
import shareInsightsImg from '@/assets/Solution/want-to-achieve/share-business-insights.png';
import improveTeamImg from '@/assets/Solution/want-to-achieve/improve-team-communication.png';
import engageCustomersImg from '@/assets/Solution/want-to-achieve/engage-customers.png';
import alignOperationsImg from '@/assets/Solution/want-to-achieve/align-daily-operations.png';
import { ROUTES } from '@/lib/constants/routes';

export interface AchieveCardItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  href: string;
  linkText: string;
  image: StaticImageData;
  imageAlt: string;
}

export const ACHIEVE_CARDS: readonly AchieveCardItem[] = [
  {
    id: 'business-insights',
    titleLine1: 'Share Business',
    titleLine2: 'Insights',
    description: 'Put live KPIs, reports and dashboards where decisions get made.',
    href: ROUTES.marketing.productIntegrations,
    linkText: 'See dashboard apps',
    image: shareInsightsImg,
    imageAlt: '3D business analytics cylinders with percentage metric badge',
  },
  {
    id: 'team-communication',
    titleLine1: 'Improve Team',
    titleLine2: 'Communication',
    description: 'Reach desk and deskless staff with announcements, calendars and news.',
    href: ROUTES.marketing.resources,
    linkText: 'See communication ideas',
    image: improveTeamImg,
    imageAlt: '3D overlapping communication and announcement message bubbles',
  },
  {
    id: 'engage-customers',
    titleLine1: 'Engage',
    titleLine2: 'Customers',
    description: 'Promote offers, events and branded content in lobbies and stores.',
    href: ROUTES.marketing.industries,
    linkText: 'See industry examples',
    image: engageCustomersImg,
    imageAlt: '3D customer engagement figure interacting at workstation display',
  },
  {
    id: 'motivate-sales',
    titleLine1: 'Motivate Sales',
    titleLine2: 'Teams',
    description: 'Turn CRM data into live leaderboards and win announcements.',
    href: ROUTES.marketing.productIntegrations,
    linkText: 'See RocketRankings',
    image: alignOperationsImg,
    imageAlt: '3D translucent stacked platform structure for sales motivation and coordination',
  },
] as const;

