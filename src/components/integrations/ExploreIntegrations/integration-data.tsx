import React from 'react';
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
    href: '#salesforce',
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    category: 'Analytics',
    icon: <PowerBIIcon />,
    href: '#power-bi',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Creative',
    icon: <CanvaIcon />,
    href: '#canva',
  },
  {
    id: 'trello',
    name: 'Trello',
    category: 'Productivity',
    icon: <TrelloIcon />,
    href: '#trello',
  },
  {
    id: 'grafana',
    name: 'Grafana',
    category: 'Analytics',
    icon: <GrafanaIcon />,
    href: '#grafana',
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'Productivity',
    icon: <JiraIcon />,
    href: '#jira',
  },
  {
    id: 'google',
    name: 'Google',
    category: 'Productivity',
    icon: <GoogleIcon />,
    href: '#google',
  },
  {
    id: 'asana',
    name: 'Asana',
    category: 'Productivity',
    icon: <AsanaIcon />,
    href: '#asana',
  },
] as const;
