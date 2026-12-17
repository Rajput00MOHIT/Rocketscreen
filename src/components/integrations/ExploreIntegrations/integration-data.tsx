import React from 'react';
import { getIntegrationRoute } from '@/lib/integrations';
import {
  SalesforceIcon,
  PowerBIIcon,
  CanvaIcon,
  TrelloIcon,
  GrafanaIcon,
  JiraIcon,
  GoogleIcon,
  AsanaIcon,
} from './integration-icons';

export type IntegrationCategory =
  | 'All'
  | 'Analytics'
  | 'Productivity'
  | 'Social Media'
  | 'Creative';

export interface IntegrationCardItem {
  id: string;
  name: string;
  category: 'Analytics' | 'Productivity' | 'Social Media' | 'Creative';
  icon: React.ReactNode;
  href?: string;
}

export const INTEGRATION_FILTER_CATEGORIES: readonly IntegrationCategory[] = [
  'All',
  'Analytics',
  'Productivity',
  'Social Media',
  'Creative',
] as const;

export const INTEGRATION_CARDS_DATA: readonly IntegrationCardItem[] = [
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'Analytics',
    icon: <SalesforceIcon />,
    href: getIntegrationRoute('salesforce'),
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    category: 'Analytics',
    icon: <PowerBIIcon />,
    href: getIntegrationRoute('power-bi'),
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Creative',
    icon: <CanvaIcon />,
    href: getIntegrationRoute('canva'),
  },
  {
    id: 'trello',
    name: 'Trello',
    category: 'Productivity',
    icon: <TrelloIcon />,
    href: getIntegrationRoute('trello'),
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'Analytics',
    icon: <GrafanaIcon />,
    href: getIntegrationRoute('grafana'),
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'Productivity',
    icon: <JiraIcon />,
    href: getIntegrationRoute('jira'),
  },
  {
    id: 'google',
    name: 'Google',
    category: 'Productivity',
    icon: <GoogleIcon />,
    href: getIntegrationRoute('google-drive'),
  },
  {
    id: 'asana',
    name: 'Asana',
    category: 'Productivity',
    icon: <AsanaIcon />,
    href: getIntegrationRoute('asana'),
  },
] as const;
