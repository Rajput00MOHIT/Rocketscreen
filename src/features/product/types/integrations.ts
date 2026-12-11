import type { StaticImageData } from 'next/image';

export type IntegrationCategory =
  | 'CRM'
  | 'Reporting'
  | 'Design Tool'
  | 'Project Management'
  | 'Documents'
  | 'File Storage'
  | 'Video';

export type IntegrationTier = 'FREE' | 'PRO';

export interface IntegrationAppItem {
  id: string;
  slug: string;
  name: string;
  category: IntegrationCategory;
  description: string;
  tier: IntegrationTier;
  logo: StaticImageData;
}
