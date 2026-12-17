import type { StaticImageData } from 'next/image';

import recipesHeroImg from '@/assets/Recipes/Recipes hero.png';
import aboutRecipesImg from '@/assets/Recipes/Find the right.png';

import hrImg from '@/assets/Recipes/12 cards/HR.png';
import financesImg from '@/assets/Recipes/12 cards/FIn.png';
import salesImg from '@/assets/Recipes/12 cards/Sales.png';
import devImg from '@/assets/Recipes/12 cards/dev.png';
import customerSupportImg from '@/assets/Recipes/12 cards/customer.png';
import marketingImg from '@/assets/Recipes/12 cards/Marketing.png';
import receptionImg from '@/assets/Recipes/12 cards/Reception.png';
import eventBoothImg from '@/assets/Recipes/12 cards/event both.png';
import managementImg from '@/assets/Recipes/12 cards/Mangen.png';
import showroomImg from '@/assets/Recipes/12 cards/showroom.png';
import operationsImg from '@/assets/Recipes/12 cards/opt.png';
import manufacturingImg from '@/assets/Recipes/12 cards/manufacting.png';

export interface RecipeCategoryItem {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  href?: string;
}

export const RECIPES_HERO_DATA = {
  badge: 'Recipes',
  heading: 'Make Every Screen More Meaningful',
  headingLines: ['Make Every Screen', 'More Meaningful'] as const,
  description:
    'Discover smart content ideas and ready-to-use screen combinations for every business need.',
  image: recipesHeroImg,
  imageAlt: 'RocketScreens connected display recipes illustration',
} as const;

export const ABOUT_RECIPES_DATA = {
  sectionHeading: 'About Recipes',
  heading: 'Find the Right Recipe for Your Screens',
  headingLines: ['Find the Right Recipe for', 'Your Screens'] as const,
  description:
    'Not sure what to display on your screens? Explore practical content combinations designed for different teams, business goals, and audiences. With 80+ apps available, RocketScreens helps you create balanced, engaging channels that keep everyone informed and connected.',
  image: aboutRecipesImg,
  imageAlt: 'Illustration of RocketScreens content recipe combinations',
} as const;

export const RECIPES_CATEGORIES_SECTION_DATA = {
  heading: 'Smart Screens for Every Space',
  headingLines: ['Smart Screens for', 'Every Space'] as const,
} as const;

export const RECIPE_CATEGORIES: readonly RecipeCategoryItem[] = [
  {
    id: 'human-resources',
    title: 'Human Resources',
    description:
      'Share employee updates, company announcements, HR news, and workplace information.',
    image: hrImg,
    imageAlt: 'Human Resources digital signage recipe',
  },
  {
    id: 'finances',
    title: 'Finances',
    description:
      'Display financial reports, business performance, budgets, and important financial metrics.',
    image: financesImg,
    imageAlt: 'Finances digital signage recipe',
  },
  {
    id: 'sales-leads',
    title: 'Sales & Leads',
    description:
      'Highlight sales performance, live targets, new leads, and team achievements.',
    image: salesImg,
    imageAlt: 'Sales & Leads digital signage recipe',
  },
  {
    id: 'development',
    title: 'Development',
    description:
      'Keep teams updated with project progress, development tasks, and sprint activities.',
    image: devImg,
    imageAlt: 'Development digital signage recipe',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    description:
      'Monitor support requests, customer feedback, service performance, and response metrics.',
    image: customerSupportImg,
    imageAlt: 'Customer Support digital signage recipe',
  },
  {
    id: 'marketing',
    title: 'Marketing',
    description:
      'Showcase marketing campaigns, social media updates, engagement, and campaign performance.',
    image: marketingImg,
    imageAlt: 'Marketing digital signage recipe',
  },
  {
    id: 'reception',
    title: 'Reception',
    description:
      'Welcome visitors with announcements, company information, and important updates.',
    image: receptionImg,
    imageAlt: 'Reception digital signage recipe',
  },
  {
    id: 'event-booth',
    title: 'Event Booth',
    description:
      'Capture attention with product showcases, presentations, and event information.',
    image: eventBoothImg,
    imageAlt: 'Event Booth digital signage recipe',
  },
  {
    id: 'management',
    title: 'Management',
    description:
      'Bring business insights, team performance, and organizational updates together.',
    image: managementImg,
    imageAlt: 'Management digital signage recipe',
  },
  {
    id: 'showroom',
    title: 'Showroom',
    description:
      'Present products, promotions, brand stories, and engaging visual content.',
    image: showroomImg,
    imageAlt: 'Showroom digital signage recipe',
  },
  {
    id: 'operations',
    title: 'Operations',
    description:
      'Track operational performance, daily targets, productivity, and workflow updates.',
    image: operationsImg,
    imageAlt: 'Operations digital signage recipe',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    description:
      'Monitor production output, machine performance, quality checks, and safety updates.',
    image: manufacturingImg,
    imageAlt: 'Manufacturing digital signage recipe',
  },
] as const;
