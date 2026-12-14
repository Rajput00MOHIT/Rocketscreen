import type {
  IntegrationAppItem,
  IntegrationCategory,
} from '../types/integrations';

import salesforceLogo from '@/assets/product/app-integration/icons/salesforce.png';
import powerBiLogo from '@/assets/product/app-integration/icons/power-bi.png';
import canvaLogo from '@/assets/product/app-integration/icons/canva.png';
import asanaLogo from '@/assets/product/app-integration/icons/asana.png';
import trelloLogo from '@/assets/product/app-integration/icons/trello.png';
import tableauLogo from '@/assets/product/app-integration/icons/tableau.png';
import jiraLogo from '@/assets/product/app-integration/icons/jira.png';
import confluenceLogo from '@/assets/product/app-integration/icons/confluence.png';
import googleDriveLogo from '@/assets/product/app-integration/icons/google-drive.png';
import youtubeLogo from '@/assets/product/app-integration/icons/youtube.png';

export const INTEGRATION_CATEGORIES: readonly IntegrationCategory[] = [
  'CRM',
  'Reporting',
  'Design Tool',
  'Project Management',
  'Documents',
  'File Storage',
  'Video',
] as const;

export const INTEGRATION_APPS: readonly IntegrationAppItem[] = [
  {
    id: 'salesforce',
    slug: 'salesforce',
    name: 'Salesforce',
    category: 'CRM',
    description:
      'Show Salesforce dashboards and reports on screen, refreshed automatically.',
    tier: 'PRO',
    logo: salesforceLogo,
  },
  {
    id: 'power-bi',
    slug: 'power-bi',
    name: 'Power BI',
    category: 'Reporting',
    description:
      'Display Power BI reports, dashboards and tiles as they appear in Power BI.',
    tier: 'PRO',
    logo: powerBiLogo,
  },
  {
    id: 'canva',
    slug: 'canva',
    name: 'Canva',
    category: 'Design Tool',
    description:
      'Design in the built-in Canva tool and publish to your screens.',
    tier: 'PRO',
    logo: canvaLogo,
  },
  {
    id: 'asana',
    slug: 'asana',
    name: 'Asana',
    category: 'Project Management',
    description: 'Show Asana projects, tasks and progress on screen.',
    tier: 'PRO',
    logo: asanaLogo,
  },
  {
    id: 'trello',
    slug: 'trello',
    name: 'Trello',
    category: 'Project Management',
    description: 'Display Trello boards so the whole team sees the workflow.',
    tier: 'PRO',
    logo: trelloLogo,
  },
  {
    id: 'tableau',
    slug: 'tableau',
    name: 'Tableau',
    category: 'Reporting',
    description: 'Put live Tableau dashboards on office TVs.',
    tier: 'PRO',
    logo: tableauLogo,
  },
  {
    id: 'jira',
    slug: 'jira',
    name: 'Jira',
    category: 'Project Management',
    description:
      'Show Jira issues — status, priority and assignee — on team screens.',
    tier: 'PRO',
    logo: jiraLogo,
  },
  {
    id: 'confluence',
    slug: 'confluence',
    name: 'Confluence',
    category: 'Documents',
    description: 'Display Confluence pages and team knowledge.',
    tier: 'FREE',
    logo: confluenceLogo,
  },
  {
    id: 'google-drive',
    slug: 'google-drive',
    name: 'Google Drive',
    category: 'File Storage',
    description: 'Show files from a Google Drive folder on screen.',
    tier: 'FREE',
    logo: googleDriveLogo,
  },
  {
    id: 'youtube',
    slug: 'youtube',
    name: 'YouTube',
    category: 'Video',
    description: 'Play YouTube videos, channels and playlists.',
    tier: 'FREE',
    logo: youtubeLogo,
  },
] as const;
