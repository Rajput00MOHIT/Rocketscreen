import type { BlogPost } from '@/data/blog/blogData';
import type { PricingPlan } from '@/components/marketing/Pricing/pricing-data';

export type CmsPublishStatus = 'published' | 'draft';

export interface CmsBlogPost extends BlogPost {
  status?: CmsPublishStatus;
  updatedAt?: string;
}

export interface CmsIntegrationOverride {
  slug: string;
  shortDescription?: string;
  heroHeading?: string;
  heroDescription?: string;
  videoUrl?: string;
  videoDuration?: string;
  requirements?: string[];
  accessibility?: string[];
  useCases?: string[];
  updatedAt?: string;
}

export interface CmsCaseStudyOverride {
  slug: string;
  industry?: string;
  companySize?: string;
  heroHeading?: string;
  heroDescription?: string;
  overviewParagraph?: string;
  challengeDescription?: string;
  solutionDescription?: string;
  resultsDescription?: string;
  resultsConcludingStatement?: string;
  updatedAt?: string;
}

export type CmsPricingOverride = PricingPlan;

export interface CmsPageSection {
  id: string;
  name: string;
  heading: string;
  subheading?: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  assetUrl?: string;
}

export interface CmsPageEntry {
  slug: string;
  title: string;
  route: string;
  sections: CmsPageSection[];
  updatedAt?: string;
}

export type CmsLeadType = 'contact' | 'demo';
export type CmsLeadStatus = 'new' | 'contacted' | 'archived';

export interface CmsLead {
  id: string;
  type: CmsLeadType;
  status: CmsLeadStatus;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  preferredTime?: string;
  message?: string;
  createdAt: string;
}

export interface CmsMediaItem {
  name: string;
  url: string;
  source: 'uploaded' | 'site';
  kind: 'image' | 'video';
  sizeBytes: number;
  createdAt: string;
}

export interface CmsDashboardStats {
  totalPages: number;
  totalBlogs: number;
  publishedBlogs: number;
  draftBlogs: number;
  totalIntegrations: number;
  totalCaseStudies: number;
  totalPricingPlans: number;
  newLeads: number;
  totalLeads: number;
  totalMedia: number;
}
