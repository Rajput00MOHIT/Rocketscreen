import { StaticImageData } from 'next/image';
import salesImg from '@/assets/team-clearer/sales.png';
import itImg from '@/assets/team-clearer/it.png';
import marketingImg from '@/assets/team-clearer/marketing.png';
import operationsImg from '@/assets/team-clearer/operations.png';
import customerServiceImg from '@/assets/team-clearer/customer-service.png';

export interface DepartmentItem {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
}

export const DEPARTMENTS: readonly DepartmentItem[] = [
  {
    id: 'sales',
    title: 'Sales',
    description:
      'Celebrate closed deals the moment they happen and keep quota progress in view all day with live leaderboards from Salesforce or HubSpot (RocketRankings).',
    image: salesImg,
    imageAlt: 'Sales performance dashboard displayed on a laptop with 3D metric charts and growth graphs',
  },
  {
    id: 'it',
    title: 'IT',
    description:
      'Keep system health, incident queues and service status on screen for the whole team — without giving everyone tool access.',
    image: itImg,
    imageAlt: 'Enterprise IT monitor displaying technical metrics, system dashboards, and status overview',
  },
  {
    id: 'marketing',
    title: 'Marketing',
    description:
      'Show campaign results to the company and put branded content on client-facing screens.',
    image: marketingImg,
    imageAlt: 'Marketing campaign performance, social feeds, and connected branded display cards',
  },
  {
    id: 'operations',
    title: 'Operations',
    description:
      'Make targets, schedules and production metrics visible where the work happens.',
    image: operationsImg,
    imageAlt: 'Interactive operational schedule and team timeline calendar',
  },
  {
    id: 'customer-service',
    title: 'Customer Service',
    description:
      'Keep ticket volume, response time and backlog visible so the team can act before queues grow.',
    image: customerServiceImg,
    imageAlt: 'Customer-facing service dashboard with tools and active channel updates',
  },
] as const;

