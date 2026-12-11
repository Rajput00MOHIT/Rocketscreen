import type {
  IntegrationAppItem,
  IntegrationCategory,
} from '../types/integrations';

import salesforceLogo from '@/assets/product/app integration/icons/saleforce.png';
import powerBiLogo from '@/assets/product/app integration/icons/Power bi.png';
import canvaLogo from '@/assets/product/app integration/icons/canva.png';
import asanaLogo from '@/assets/product/app integration/icons/asana.png';
import trelloLogo from '@/assets/product/app integration/icons/trello.png';
import tableauLogo from '@/assets/product/app integration/icons/tableau.png';
import jiraLogo from '@/assets/product/app integration/icons/jira.png';
import confluenceLogo from '@/assets/product/app integration/icons/confluence.png';
import googleDriveLogo from '@/assets/product/app integration/icons/google drive.png';
import youtubeLogo from '@/assets/product/app integration/icons/youtube.png';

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
      'A leading CRM that helps teams manage leads and boost sales.',
    tier: 'PRO',
    logo: salesforceLogo,
  },
  {
    id: 'power-bi',
    slug: 'power-bi',
    name: 'Power BI',
    category: 'Reporting',
    description:
      'Turn data into insights and make smarter business decisions.',
    tier: 'PRO',
    logo: powerBiLogo,
  },
  {
    id: 'canva',
    slug: 'canva',
    name: 'Canva',
    category: 'Design Tool',
    description: 'Create stunning designs with ready-to-use templates.',
    tier: 'PRO',
    logo: canvaLogo,
  },
  {
    id: 'asana',
    slug: 'asana',
    name: 'Asana',
    category: 'Project Management',
    description: 'Manage projects, tasks, and updates effortlessly.',
    tier: 'PRO',
    logo: asanaLogo,
  },
  {
    id: 'trello',
    slug: 'trello',
    name: 'Trello',
    category: 'Project Management',
    description: 'Manage tasks easily with simple Kanban boards.',
    tier: 'PRO',
    logo: trelloLogo,
  },
  {
    id: 'tableau',
    slug: 'tableau',
    name: 'Tableau',
    category: 'Reporting',
    description: 'Visualize data, create reports, and share insights easily.',
    tier: 'PRO',
    logo: tableauLogo,
  },
  {
    id: 'jira',
    slug: 'jira',
    name: 'Jira',
    category: 'Project Management',
    description: 'Track, assign, and organize project issues effortlessly.',
    tier: 'PRO',
    logo: jiraLogo,
  },
  {
    id: 'confluence',
    slug: 'confluence',
    name: 'Confluence',
    category: 'Documents',
    description: 'Create stunning designs with ready-to-use templates.',
    tier: 'PRO',
    logo: confluenceLogo,
  },
  {
    id: 'google-drive',
    slug: 'google-drive',
    name: 'Google Drive',
    category: 'File Storage',
    description: 'Display Google Drive files directly on your screens.',
    tier: 'PRO',
    logo: googleDriveLogo,
  },
  {
    id: 'youtube',
    slug: 'youtube',
    name: 'YouTube',
    category: 'Video',
    description:
      'Display YouTube videos, channels, and playlists on your screens.',
    tier: 'PRO',
    logo: youtubeLogo,
  },
] as const;
