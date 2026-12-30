import type { BlogPost } from '@/data/blog/blogData';
import type { PricingPlan } from '@/components/marketing/Pricing/pricing-data';

export type CmsPublishStatus = 'published' | 'draft';

export interface CmsBlogPost extends BlogPost {
  status?: CmsPublishStatus;
  updatedAt?: string;
}

export interface CmsIntegrationOverride {
  slug: string;
  tagline?: string;
  shortDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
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
  tagline?: string;
  shortDescription?: string;
  seoTitle?: string;
  seoDescription?: string;
  heroHeading?: string;
  heroDescription?: string;
  overviewParagraph?: string;
  industry?: string;
  companySize?: string;
  challengeDescription?: string;
  solutionDescription?: string;
  resultsDescription?: string;
  resultsConcludingStatement?: string;
  updatedAt?: string;
}

export type CmsPricingOverride = PricingPlan;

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
  sizeBytes: number;
  createdAt: string;
}

export interface CmsDashboardStats {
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
