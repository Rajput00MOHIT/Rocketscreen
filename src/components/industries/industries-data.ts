import type { IndustrySpaceItem } from './types';

import corporateImg from '@/assets/product/indrusties/Corporate.png';
import educationImg from '@/assets/product/indrusties/Education.png';
import entertainmentImg from '@/assets/product/indrusties/Entertainment.png';
import healthcareImg from '@/assets/product/indrusties/Healthcare.png';
import hospitalityImg from '@/assets/product/indrusties/Hospitality.png';
import personalUseImg from '@/assets/product/indrusties/Personal use.png';
import retailImg from '@/assets/product/indrusties/Retail.png';
import smallBusinessImg from '@/assets/product/indrusties/small business.png';

export const INDUSTRY_SPACES: readonly IndustrySpaceItem[] = [
  {
    id: 'corporate',
    title: 'Corporate',
    description:
      'Keep employees informed with real-time updates, announcements, and business dashboards.',
    image: corporateImg,
    imageAlt: 'Modern corporate office buildings 3D illustration',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Share announcements, schedules, events, and campus updates across displays.',
    image: educationImg,
    imageAlt: 'Graduation cap, books, and globe education 3D illustration',
  },
  {
    id: 'entertainment',
    title: 'Entertainment',
    description:
      'Promote events, display schedules, and captivate audiences with dynamic content.',
    image: entertainmentImg,
    imageAlt: 'Entertainment media and social streaming 3D illustration',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Display patient information, announcements, directions, and important updates.',
    image: healthcareImg,
    imageAlt: 'Modern hospital building healthcare 3D illustration',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description:
      'Showcase menus, promotions, welcome messages, and local attractions.',
    image: hospitalityImg,
    imageAlt: 'Hotel resort building hospitality 3D illustration',
  },
  {
    id: 'personal-use',
    title: 'Personal Use',
    description:
      'Display family photos, schedules, reminders, and everyday updates.',
    image: personalUseImg,
    imageAlt: 'Person viewing personal updates on a tablet',
  },
  {
    id: 'retail',
    title: 'Retail',
    description:
      'Showcase products, offers, pricing, menus, and promotions.',
    image: retailImg,
    imageAlt: 'Retail storefront 3D illustration',
  },
  {
    id: 'small-businesses',
    title: 'Small Businesses',
    description:
      'Promote your services, highlight offers, and connect with customers.',
    image: smallBusinessImg,
    imageAlt: 'Small business shopfront 3D illustration',
  },
] as const;
