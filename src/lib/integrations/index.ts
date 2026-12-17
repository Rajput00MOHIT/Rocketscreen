import {
  INTEGRATION_SLUGS,
  INTEGRATIONS_DETAIL_MAP,
  INTEGRATIONS_DETAIL_LIST,
  type IntegrationDetailConfig,
  type IntegrationSlug,
} from '@/data/integrations';

export function isSupportedIntegrationSlug(
  slug: string
): slug is IntegrationSlug {
  return (INTEGRATION_SLUGS as readonly string[]).includes(slug);
}

export function getIntegrationBySlug(
  slug: string
): IntegrationDetailConfig | undefined {
  if (!isSupportedIntegrationSlug(slug)) {
    return undefined;
  }
  return INTEGRATIONS_DETAIL_MAP[slug];
}

export function getIntegrationRoute(slug: IntegrationSlug): string {
  return `/integrations/${slug}`;
}

export function getAllIntegrationSlugs(): readonly IntegrationSlug[] {
  return INTEGRATION_SLUGS;
}

export function getAllIntegrations(): readonly IntegrationDetailConfig[] {
  return INTEGRATIONS_DETAIL_LIST;
}

export const LEGACY_INTEGRATION_REDIRECTS = [
  { source: '/powerbi', destination: '/integrations/power-bi', permanent: true },
  { source: '/apps-powerbi', destination: '/integrations/power-bi', permanent: true },
  { source: '/apps-tableau', destination: '/integrations/tableau', permanent: true },
  { source: '/apps-canva', destination: '/integrations/canva', permanent: true },
  { source: '/apps-powerpoint', destination: '/integrations/powerpoint', permanent: true },
  { source: '/salesforce', destination: '/integrations/salesforce', permanent: true },
  { source: '/asana', destination: '/integrations/asana', permanent: true },
  { source: '/trello', destination: '/integrations/trello', permanent: true },
  { source: '/jira-issues', destination: '/integrations/jira', permanent: true },
  { source: '/google-drive', destination: '/integrations/google-drive', permanent: true },
  { source: '/apps-databox', destination: '/integrations/databox', permanent: true },
  { source: '/apps-grafana', destination: '/integrations/grafana', permanent: true },
  { source: '/apps-klipfolio', destination: '/integrations/klipfolio', permanent: true },
] as const;
