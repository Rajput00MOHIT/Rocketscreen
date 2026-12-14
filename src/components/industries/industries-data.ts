import type { IndustrySpaceItem } from './types';

import corporateImg from '@/assets/product/industries/corporate.png';
import educationImg from '@/assets/product/industries/education.png';
import entertainmentImg from '@/assets/product/industries/entertainment.png';
import healthcareImg from '@/assets/product/industries/healthcare.png';
import hospitalityImg from '@/assets/product/industries/hospitality.png';
import personalUseImg from '@/assets/product/industries/personal-use.png';
import retailImg from '@/assets/product/industries/retail.png';
import smallBusinessImg from '@/assets/product/industries/small-business.png';

export const INDUSTRY_SPACES: readonly IndustrySpaceItem[] = [
  {
    id: 'corporate',
    title: 'Corporate',
    description:
      'Keep every office on the same page. Show KPIs from Power BI or Salesforce, company news and visitor welcomes on lobby and floor screens, managed centrally.',
    image: corporateImg,
    imageAlt: 'Modern corporate office buildings 3D illustration',
  },
  {
    id: 'education',
    title: 'Education',
    description:
      'Share bell schedules, events, closures and campus news across buildings — and update them from your phone.',
    image: educationImg,
    imageAlt: 'Graduation cap, books, and globe education 3D illustration',
  },
  {
    id: 'entertainment',
    title: 'Entertainment',
    description:
      'Promote upcoming events, show schedules and give sponsors screen time between shows.',
    image: entertainmentImg,
    imageAlt: 'Entertainment media and social streaming 3D illustration',
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    description:
      'Ease waiting-room anxiety with wait updates, wayfinding, health tips and staff notices. Keep patient-identifiable information off public screens.',
    image: healthcareImg,
    imageAlt: 'Modern hospital building healthcare 3D illustration',
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    description:
      'Welcome guests, show menus and event schedules, and point visitors to local attractions.',
    image: hospitalityImg,
    imageAlt: 'Hotel resort building hospitality 3D illustration',
  },
  {
    id: 'personal-use',
    title: 'Personal Use',
    description:
      'Put family calendars, chore charts, schedules and photo slideshows on a TV at home.',
    image: personalUseImg,
    imageAlt: 'Person viewing personal updates on a tablet',
  },
  {
    id: 'retail',
    title: 'Retail',
    description:
      'Show prices, offers, opening hours and social posts, and change them across stores at once.',
    image: retailImg,
    imageAlt: 'Retail storefront 3D illustration',
  },
  {
    id: 'small-businesses',
    title: 'Small Businesses',
    description:
      'Turn a single TV into a promotion board for your services and offers — no signage hardware needed with the WebTV player.',
    image: smallBusinessImg,
    imageAlt: 'Small business shopfront 3D illustration',
  },
] as const;
