import { StaticImageData } from 'next/image';
import dashboardImg from '@/assets/integration/Dashboard any.png';
import crmImg from '@/assets/integration/CRM sales.png';
import projectImg from '@/assets/integration/Project mngmnt.png';
import socialImg from '@/assets/integration/Social media.png';
import calendarImg from '@/assets/integration/Calenders.png';
import documentImg from '@/assets/integration/Document presentetion.png';

export interface IntegrationCategoryItem {
  id: string;
  title: string;
  titleLines?: [string, string];
  description: string;
  platforms: string;
  imageSrc: StaticImageData;
  imageAlt: string;
  layout: 'content-left' | 'content-right';
}

export const INTEGRATION_CATEGORIES: readonly IntegrationCategoryItem[] = [
  {
    id: 'dashboards-analytics',
    title: 'Dashboards & Analytics',
    titleLines: ['Dashboards &', 'Analytics'],
    description: 'Display business metrics, reports, and performance insights.',
    platforms: 'Power BI · Tableau · Grafana · Databox',
    imageSrc: dashboardImg,
    imageAlt: 'Pink 3D analytics dashboard with charts, graphs and metrics',
    layout: 'content-left',
  },
  {
    id: 'crm-sales',
    title: 'CRM & Sales',
    titleLines: ['CRM & Sales', ''],
    description: 'Track sales performance, leads, and customer activities.',
    platforms: 'Salesforce · CRM tools',
    imageSrc: crmImg,
    imageAlt: 'Pink 3D CRM dashboard with sales metrics, user profiles and analytics',
    layout: 'content-right',
  },
  {
    id: 'project-management',
    title: 'Project Management',
    titleLines: ['Project', 'Management'],
    description: 'Show tasks, project progress, and team updates.',
    platforms: 'Asana · Trello · Jira',
    imageSrc: projectImg,
    imageAlt: 'Pink 3D project management dashboard with task lists, progress indicators and team activity',
    layout: 'content-left',
  },
  {
    id: 'social-media',
    title: 'Social Media',
    titleLines: ['Social Media', ''],
    description: 'Share social feeds, campaigns, and brand updates.',
    platforms: 'Facebook · YouTube · X',
    imageSrc: socialImg,
    imageAlt: 'Pink 3D social media content interface with promotional graphics, engagement elements and sharing symbols',
    layout: 'content-right',
  },
  {
    id: 'calendars-productivity',
    title: 'Calendars & Productivity',
    titleLines: ['Calendars & Productivity', ''],
    description: 'Display schedules, meetings, and important reminders.',
    platforms: 'Google Calendar · Office 365',
    imageSrc: calendarImg,
    imageAlt: 'Pink 3D calendar interface with meeting schedules, clock and notification elements',
    layout: 'content-left',
  },
  {
    id: 'documents-presentations',
    title: 'Documents & Presentations',
    titleLines: ['Documents &', 'Presentations'],
    description: 'Show presentations, documents, and shared files.',
    platforms: 'Google Drive · Docs · Slides · PowerPoint',
    imageSrc: documentImg,
    imageAlt: 'Pink 3D document and presentation interface',
    layout: 'content-right',
  },
] as const;
