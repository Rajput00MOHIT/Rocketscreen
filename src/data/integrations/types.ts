import type { StaticImageData } from 'next/image';

export const INTEGRATION_SLUGS = [
  'salesforce',
  'power-bi',
  'tableau',
  'asana',
  'canva',
  'trello',
  'jira',
  'google-drive',
  'powerpoint',
  'databox',
  'grafana',
  'klipfolio',
] as const;

export type IntegrationSlug = (typeof INTEGRATION_SLUGS)[number];

export interface IntegrationLogoAsset {
  /** Local brand logo asset when available */
  src?: StaticImageData;
  /** Accessible alt text for the integration logo */
  alt: string;
  /** Icon key for SVG fallback or centralized icon mapping */
  iconKey: IntegrationSlug;
  /** Hero mockup rule: brand logo sits centered inside the desktop/screen mockup */
  centerInMockup: true;
}

export interface IntegrationHeroConfig {
  badge: string;
  heading: string;
  /** Optional explicit two-line split for desktop hero heading */
  headingLines?: readonly [string, string];
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

export type IntegrationFeatureIconKey =
  | 'setup'
  | 'realtime'
  | 'reports'
  | 'efficiency'
  | 'integration'
  | 'publish'
  | 'insights'
  | 'security'
  | 'default';

export interface IntegrationFeatureChip {
  label: string;
  iconKey?: IntegrationFeatureIconKey;
}

export interface IntegrationMediaAsset {
  src: StaticImageData;
  alt: string;
}

export interface IntegrationOverviewConfig {
  sectionHeading: string;
  sectionHeadingLines?: readonly [string, string];
  heading: string;
  headingLines?: readonly [string, string];
  description: string;
  highlights: readonly (string | IntegrationFeatureChip)[];
  image?: IntegrationMediaAsset;
}

export interface IntegrationFeaturesConfig {
  heading: string;
  headingLines?: readonly [string, string];
  description: string;
  items: readonly (string | IntegrationFeatureChip)[];
  image?: IntegrationMediaAsset;
}

export interface IntegrationSetupVideoConfig {
  heading: string;
  description: string;
  durationLabel: string;
  videoUrl?: string;
  posterImage?: IntegrationMediaAsset;
  isVideoAvailable?: boolean;
}

export type IntegrationInfoCardIconKey =
  | 'requirements'
  | 'accessibility'
  | 'use-cases';

export interface IntegrationInfoCardItem {
  id: string;
  iconKey: IntegrationInfoCardIconKey;
  title: string;
  items: readonly string[];
}

export interface IntegrationBusinessAppsConfig {
  heading: string;
  headingLines?: readonly [string, string];
  requirements: readonly string[];
  accessibility: readonly string[];
  useCases: readonly string[];
  /** Optional custom card list override; defaults to Requirements, Accessibility, Use Cases */
  cards?: readonly IntegrationInfoCardItem[];
}

export interface IntegrationFreeTrialCTAConfig {
  heading: string;
  subheading: string;
  note: string;
  buttonLabel: string;
  buttonHref: string;
}

export interface IntegrationVideoDemoConfig {
  thumbnail?: IntegrationMediaAsset;
  videoUrl?: string;
  playButtonLabel: string;
  title?: string;
}

export interface IntegrationDetailConfig {
  slug: IntegrationSlug;
  name: string;
  category: string;
  tier: 'FREE' | 'PRO';
  shortDescription: string;
  logo: IntegrationLogoAsset;
  hero: IntegrationHeroConfig;
  overview: IntegrationOverviewConfig;
  features: IntegrationFeaturesConfig;
  setupVideo: IntegrationSetupVideoConfig;
  businessApps: IntegrationBusinessAppsConfig;
  videoDemo?: IntegrationVideoDemoConfig;
  cta: IntegrationFreeTrialCTAConfig;
  seo: {
    title: string;
    description: string;
  };
  legacyPaths: readonly string[];
}
