import type { StaticImageData } from 'next/image';

export const CASE_STUDY_SLUGS = [
  'checkedup',
  'dumbfriendsleague',
  'tcwglobal',
] as const;

export type CaseStudySlug = (typeof CASE_STUDY_SLUGS)[number];

export interface CaseStudyImageAsset {
  src: string;
  alt: string;
}

export interface CaseStudyQuote {
  quote: string;
  author: string;
  role: string;
}

export interface CaseStudyConfig {
  slug: CaseStudySlug;
  companyName: string;
  industry: string;
  companySize: string;
  mainFocus: string;
  integrationsUsed: readonly string[];
  hero: {
    badge: string;
    title: string;
    titleLines?: readonly [string, string];
    subtitle: string;
    localImage?: StaticImageData;
    dashboardVariant?: 'salesforce' | 'adoption' | 'department-comms';
    image?: CaseStudyImageAsset;
  };
  overview: {
    heading: string;
    summary: string;
    localImage?: StaticImageData;
    illustrationVariant?: 'healthcare' | 'animal-shelter' | 'workforce';
    image?: CaseStudyImageAsset;
  };
  challengeSolution: {
    heading: string;
    headingLines?: readonly [string, string];
    problemTitle: string;
    problemDescription: string;
    solutionTitle: string;
    solutionDescription: string;
    variantKey: CaseStudySlug;
  };
  challenge: {
    heading: string;
    paragraphs: readonly string[];
    quote?: CaseStudyQuote;
  };
  solution: {
    heading: string;
    paragraphs: readonly string[];
    quote?: CaseStudyQuote;
    image?: CaseStudyImageAsset;
  };
  results: {
    heading: string;
    description?: string;
    concludingStatement?: string;
    localImage?: StaticImageData;
    illustrationAlt?: string;
    variantKey?: CaseStudySlug;
    paragraphs: readonly string[];
    quotes: readonly CaseStudyQuote[];
    closingHeading: string;
    closingParagraph: string;
  };
  cta: {
    heading: string;
    buttonLabel: string;
    buttonHref: string;
  };
  seo: {
    title: string;
    description: string;
  };
  legacyPath: string;
}
