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
    description: 'Show live KPIs, reports and monitoring dashboards.',
    platforms: 'Power BI · Tableau · Looker Studio · Grafana · Databox · Domo',
    imageSrc: dashboardImg,
    imageAlt: 'Pink 3D analytics dashboard with charts, graphs and metrics',
    layout: 'content-left',
  },
  {
    id: 'crm-sales',
    title: 'CRM & Sales',
    titleLines: ['CRM & Sales', ''],
    description: 'Track pipeline, wins and rankings with live leaderboards.',
    platforms: 'Salesforce · HubSpot · RocketRankings',
    imageSrc: crmImg,
    imageAlt: 'Pink 3D CRM dashboard with sales metrics, user profiles and analytics',
    layout: 'content-right',
  },
  {
    id: 'project-management',
    title: 'Project Management',
    titleLines: ['Project', 'Management'],
    description: 'Show tasks, sprints and project progress.',
    platforms: 'Asana · Trello · Jira · monday.com',
    imageSrc: projectImg,
    imageAlt: 'Pink 3D project management dashboard with task lists, progress indicators and team activity',
    layout: 'content-left',
  },
  {
    id: 'social-media',
    title: 'Social & Video',
    titleLines: ['Social & Video', ''],
    description: 'Share social posts, brand videos and playlists.',
    platforms: 'YouTube · Vimeo · Facebook · Instagram · X',
    imageSrc: socialImg,
    imageAlt: 'Pink 3D social media content interface with promotional graphics, engagement elements and sharing symbols',
    layout: 'content-right',
  },
  {
    id: 'calendars-productivity',
    title: 'Calendars & Communication',
    titleLines: ['Calendars &', 'Communication'],
    description: 'Display schedules, meetings and team messages.',
    platforms: 'Google Calendar · Office 365 · Slack · Microsoft Teams',
    imageSrc: calendarImg,
    imageAlt: 'Pink 3D calendar interface with meeting schedules, clock and notification elements',
    layout: 'content-left',
  },
  {
    id: 'documents-presentations',
    title: 'Documents & Presentations',
    titleLines: ['Documents &', 'Presentations'],
    description: 'Play slides and show documents and shared files.',
    platforms: 'Google Drive · Google Slides · PowerPoint · PDF · SharePoint',
    imageSrc: documentImg,
    imageAlt: 'Pink 3D document and presentation interface',
    layout: 'content-right',
  },
] as const;
