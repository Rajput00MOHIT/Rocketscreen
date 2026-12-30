import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { BLOG_POSTS } from '@/data/blog/blogData';
import {
  INTEGRATIONS_DETAIL_LIST,
  INTEGRATIONS_DETAIL_MAP,
  type IntegrationDetailConfig,
  type IntegrationSlug,
} from '@/data/integrations';
import {
  CASE_STUDIES_LIST,
  CASE_STUDIES_MAP,
  type CaseStudyConfig,
  type CaseStudySlug,
} from '@/data/case-studies';
import {
  PRICING_PLANS,
  type PricingPlan,
} from '@/components/marketing/Pricing/pricing-data';
import { DEFAULT_CMS_PAGES } from './defaultPages';
import type {
  CmsBlogPost,
  CmsCaseStudyOverride,
  CmsDashboardStats,
  CmsIntegrationOverride,
  CmsLead,
  CmsLeadStatus,
  CmsLeadType,
  CmsMediaItem,
  CmsPageEntry,
  CmsPageSection,
} from './types';

const CMS_DATA_DIR = path.join(process.cwd(), 'data', 'cms');
const CMS_UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads', 'cms');

const BLOG_FILE = path.join(CMS_DATA_DIR, 'blog.json');
const INTEGRATIONS_FILE = path.join(CMS_DATA_DIR, 'integrations.json');
const CASE_STUDIES_FILE = path.join(CMS_DATA_DIR, 'case-studies.json');
const PRICING_FILE = path.join(CMS_DATA_DIR, 'pricing.json');
const PAGES_FILE = path.join(CMS_DATA_DIR, 'pages.json');
const LEADS_FILE = path.join(CMS_DATA_DIR, 'leads.json');

async function ensureDir(dirPath: string): Promise<void> {
  await fs.mkdir(dirPath, { recursive: true });
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJsonFile<T>(filePath: string, data: T): Promise<void> {
  await ensureDir(path.dirname(filePath));
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

/* ==========================================================================
   BLOG POSTS
   ========================================================================== */

export async function getAllCmsBlogPosts(options?: {
  includeDrafts?: boolean;
}): Promise<CmsBlogPost[]> {
  const stored = await readJsonFile<CmsBlogPost[] | null>(BLOG_FILE, null);
  const posts: CmsBlogPost[] =
    stored ??
    BLOG_POSTS.map((post) => ({
      ...post,
      status: 'published',
    }));

  if (options?.includeDrafts) {
    return posts;
  }

  return posts.filter((post) => post.status !== 'draft');
}

export async function getCmsBlogPostBySlug(
  slug: string,
  options?: { includeDrafts?: boolean }
): Promise<CmsBlogPost | undefined> {
  const posts = await getAllCmsBlogPosts(options);
  return posts.find((p) => p.slug === slug);
}

export async function upsertCmsBlogPost(
  input: Omit<CmsBlogPost, 'id'> & { id?: string }
): Promise<CmsBlogPost> {
  const posts = await getAllCmsBlogPosts({ includeDrafts: true });
  const now = new Date().toISOString();
  const normalizedSlug = input.slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const existingIndex = input.id
    ? posts.findIndex((p) => p.id === input.id)
    : posts.findIndex((p) => p.slug === normalizedSlug);

  if (existingIndex >= 0) {
    const updated: CmsBlogPost = {
      ...posts[existingIndex],
      ...input,
      id: posts[existingIndex].id,
      slug: normalizedSlug || posts[existingIndex].slug,
      updatedAt: now,
    };
    posts[existingIndex] = updated;
    await writeJsonFile(BLOG_FILE, posts);
    return updated;
  }

  const created: CmsBlogPost = {
    ...input,
    id: input.id || `post-${crypto.randomUUID().slice(0, 8)}`,
    slug: normalizedSlug || `post-${Date.now()}`,
    status: input.status || 'published',
    updatedAt: now,
  };
  posts.unshift(created);
  await writeJsonFile(BLOG_FILE, posts);
  return created;
}

export async function deleteCmsBlogPost(id: string): Promise<boolean> {
  const posts = await getAllCmsBlogPosts({ includeDrafts: true });
  const filtered = posts.filter((p) => p.id !== id);
  if (filtered.length === posts.length) {
    return false;
  }
  await writeJsonFile(BLOG_FILE, filtered);
  return true;
}

/* ==========================================================================
   INTEGRATIONS
   ========================================================================== */

function mergeIntegrationConfig(
  base: IntegrationDetailConfig,
  override?: CmsIntegrationOverride
): IntegrationDetailConfig {
  if (!override) return base;
  return {
    ...base,
    shortDescription: override.shortDescription ?? base.shortDescription,
    hero: {
      ...base.hero,
      heading: override.heroHeading ?? base.hero.heading,
      description: override.heroDescription ?? base.hero.description,
    },
    setupVideo: {
      ...base.setupVideo,
      videoUrl:
        override.videoUrl !== undefined
          ? override.videoUrl
          : base.setupVideo.videoUrl,
      durationLabel: override.videoDuration ?? base.setupVideo.durationLabel,
    },
    businessApps: {
      ...base.businessApps,
      requirements: override.requirements ?? base.businessApps.requirements,
      accessibility: override.accessibility ?? base.businessApps.accessibility,
      useCases: override.useCases ?? base.businessApps.useCases,
    },
  };
}

export async function getAllCmsIntegrations(): Promise<IntegrationDetailConfig[]> {
  const overrides = await readJsonFile<Record<string, CmsIntegrationOverride>>(
    INTEGRATIONS_FILE,
    {}
  );
  return INTEGRATIONS_DETAIL_LIST.map((item) =>
    mergeIntegrationConfig(item, overrides[item.slug])
  );
}

export async function getCmsIntegrationBySlug(
  slug: string
): Promise<IntegrationDetailConfig | undefined> {
  const base = INTEGRATIONS_DETAIL_MAP[slug as IntegrationSlug];
  if (!base) return undefined;
  const overrides = await readJsonFile<Record<string, CmsIntegrationOverride>>(
    INTEGRATIONS_FILE,
    {}
  );
  return mergeIntegrationConfig(base, overrides[slug]);
}

export async function updateCmsIntegration(
  slug: string,
  patch: Omit<CmsIntegrationOverride, 'slug'>
): Promise<IntegrationDetailConfig | undefined> {
  const base = INTEGRATIONS_DETAIL_MAP[slug as IntegrationSlug];
  if (!base) return undefined;

  const overrides = await readJsonFile<Record<string, CmsIntegrationOverride>>(
    INTEGRATIONS_FILE,
    {}
  );
  const nextOverride: CmsIntegrationOverride = {
    ...overrides[slug],
    ...patch,
    slug,
    updatedAt: new Date().toISOString(),
  };
  overrides[slug] = nextOverride;
  await writeJsonFile(INTEGRATIONS_FILE, overrides);
  return mergeIntegrationConfig(base, nextOverride);
}

/* ==========================================================================
   CASE STUDIES
   ========================================================================== */

function mergeCaseStudyConfig(
  base: CaseStudyConfig,
  override?: CmsCaseStudyOverride
): CaseStudyConfig {
  if (!override) return base;
  return {
    ...base,
    industry: override.industry ?? base.industry,
    companySize: override.companySize ?? base.companySize,
    hero: {
      ...base.hero,
      title: override.heroHeading ?? base.hero.title,
      subtitle: override.heroDescription ?? base.hero.subtitle,
    },
    overview: {
      ...base.overview,
      summary: override.overviewParagraph ?? base.overview.summary,
    },
    challengeSolution: {
      ...base.challengeSolution,
      problemDescription:
        override.challengeDescription ??
        base.challengeSolution.problemDescription,
      solutionDescription:
        override.solutionDescription ??
        base.challengeSolution.solutionDescription,
    },
    results: {
      ...base.results,
      description: override.resultsDescription ?? base.results.description,
      concludingStatement:
        override.resultsConcludingStatement ?? base.results.concludingStatement,
    },
  };
}

export async function getAllCmsCaseStudies(): Promise<CaseStudyConfig[]> {
  const overrides = await readJsonFile<Record<string, CmsCaseStudyOverride>>(
    CASE_STUDIES_FILE,
    {}
  );
  return CASE_STUDIES_LIST.map((item) =>
    mergeCaseStudyConfig(item, overrides[item.slug])
  );
}

export async function getCmsCaseStudyBySlug(
  slug: string
): Promise<CaseStudyConfig | undefined> {
  const base = CASE_STUDIES_MAP[slug as CaseStudySlug];
  if (!base) return undefined;
  const overrides = await readJsonFile<Record<string, CmsCaseStudyOverride>>(
    CASE_STUDIES_FILE,
    {}
  );
  return mergeCaseStudyConfig(base, overrides[slug]);
}

export async function updateCmsCaseStudy(
  slug: string,
  patch: Omit<CmsCaseStudyOverride, 'slug'>
): Promise<CaseStudyConfig | undefined> {
  const base = CASE_STUDIES_MAP[slug as CaseStudySlug];
  if (!base) return undefined;

  const overrides = await readJsonFile<Record<string, CmsCaseStudyOverride>>(
    CASE_STUDIES_FILE,
    {}
  );
  const nextOverride: CmsCaseStudyOverride = {
    ...overrides[slug],
    ...patch,
    slug,
    updatedAt: new Date().toISOString(),
  };
  overrides[slug] = nextOverride;
  await writeJsonFile(CASE_STUDIES_FILE, overrides);
  return mergeCaseStudyConfig(base, nextOverride);
}

/* ==========================================================================
   PRICING PLANS
   ========================================================================== */

export async function getCmsPricingPlans(): Promise<PricingPlan[]> {
  const stored = await readJsonFile<PricingPlan[] | null>(PRICING_FILE, null);
  return stored ?? [...PRICING_PLANS];
}

export async function updateCmsPricingPlans(
  plans: PricingPlan[]
): Promise<PricingPlan[]> {
  await writeJsonFile(PRICING_FILE, plans);
  return plans;
}

/* ==========================================================================
   LEADS (CONTACT & DEMO SUBMISSIONS)
   ========================================================================== */

export async function getCmsLeads(): Promise<CmsLead[]> {
  return readJsonFile<CmsLead[]>(LEADS_FILE, []);
}

export async function addCmsLead(input: {
  type: CmsLeadType;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  preferredTime?: string;
  message?: string;
}): Promise<CmsLead> {
  const leads = await getCmsLeads();
  const lead: CmsLead = {
    id: `lead-${crypto.randomUUID().slice(0, 8)}`,
    type: input.type,
    status: 'new',
    name: input.name,
    email: input.email,
    phone: input.phone || undefined,
    company: input.company || undefined,
    preferredTime: input.preferredTime || undefined,
    message: input.message || undefined,
    createdAt: new Date().toISOString(),
  };
  leads.unshift(lead);
  await writeJsonFile(LEADS_FILE, leads);
  return lead;
}

export async function updateCmsLeadStatus(
  id: string,
  status: CmsLeadStatus
): Promise<CmsLead | undefined> {
  const leads = await getCmsLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx < 0) return undefined;
  leads[idx] = { ...leads[idx], status };
  await writeJsonFile(LEADS_FILE, leads);
  return leads[idx];
}

export async function deleteCmsLead(id: string): Promise<boolean> {
  const leads = await getCmsLeads();
  const filtered = leads.filter((l) => l.id !== id);
  if (filtered.length === leads.length) return false;
  await writeJsonFile(LEADS_FILE, filtered);
  return true;
}

/* ==========================================================================
   SITE PAGES & SECTIONS HIERARCHY
   ========================================================================== */

export async function getAllCmsPages(): Promise<CmsPageEntry[]> {
  const overrides = await readJsonFile<Record<string, CmsPageSection[]>>(
    PAGES_FILE,
    {}
  );
  return DEFAULT_CMS_PAGES.map((page) => ({
    ...page,
    sections: overrides[page.slug] ?? page.sections,
  }));
}

export async function getCmsPageBySlug(
  slug: string
): Promise<CmsPageEntry | undefined> {
  const pages = await getAllCmsPages();
  return pages.find((p) => p.slug === slug);
}

export async function updateCmsPage(
  slug: string,
  sections: CmsPageSection[]
): Promise<CmsPageEntry | undefined> {
  const base = DEFAULT_CMS_PAGES.find((p) => p.slug === slug);
  if (!base) return undefined;

  const overrides = await readJsonFile<Record<string, CmsPageSection[]>>(
    PAGES_FILE,
    {}
  );
  overrides[slug] = sections;
  await writeJsonFile(PAGES_FILE, overrides);
  return {
    ...base,
    sections,
    updatedAt: new Date().toISOString(),
  };
}

/* ==========================================================================
   MEDIA LIBRARY (UPLOADED + SITE ASSETS)
   ========================================================================== */

function getAssetKind(fileName: string): 'image' | 'video' | null {
  const ext = path.extname(fileName).toLowerCase();
  if (['.png', '.jpg', '.jpeg', '.webp', '.gif', '.svg'].includes(ext)) {
    return 'image';
  }
  if (['.mp4', '.webm'].includes(ext)) {
    return 'video';
  }
  return null;
}

async function scanPublicDir(
  absDir: string,
  urlPrefix: string,
  source: 'uploaded' | 'site'
): Promise<CmsMediaItem[]> {
  try {
    const entries = await fs.readdir(absDir, { withFileTypes: true });
    const items: CmsMediaItem[] = [];
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const kind = getAssetKind(entry.name);
      if (!kind) continue;
      const fullPath = path.join(absDir, entry.name);
      const stat = await fs.stat(fullPath);
      items.push({
        name: entry.name,
        url: `${urlPrefix}/${encodeURIComponent(entry.name)}`,
        source,
        kind,
        sizeBytes: stat.size,
        createdAt: stat.birthtime.toISOString(),
      });
    }
    return items;
  } catch {
    return [];
  }
}

export async function listCmsMedia(): Promise<CmsMediaItem[]> {
  await ensureDir(CMS_UPLOADS_DIR);
  const [uploaded, videos, assets] = await Promise.all([
    scanPublicDir(CMS_UPLOADS_DIR, '/uploads/cms', 'uploaded'),
    scanPublicDir(path.join(process.cwd(), 'public', 'videos'), '/videos', 'site'),
    scanPublicDir(path.join(process.cwd(), 'public', 'assets'), '/assets', 'site'),
  ]);
  return [...uploaded, ...videos, ...assets].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export async function saveCmsMediaFile(
  originalName: string,
  buffer: Buffer
): Promise<CmsMediaItem> {
  await ensureDir(CMS_UPLOADS_DIR);
  const ext = path.extname(originalName).toLowerCase() || '.png';
  const base = path
    .basename(originalName, ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 48);
  const fileName = `${base || 'asset'}-${Date.now()}${ext}`;
  const fullPath = path.join(CMS_UPLOADS_DIR, fileName);
  await fs.writeFile(fullPath, buffer);
  const stat = await fs.stat(fullPath);
  return {
    name: fileName,
    url: `/uploads/cms/${encodeURIComponent(fileName)}`,
    source: 'uploaded',
    kind: getAssetKind(fileName) || 'image',
    sizeBytes: stat.size,
    createdAt: stat.birthtime.toISOString(),
  };
}

export async function deleteCmsMediaFile(fileName: string): Promise<boolean> {
  const safeName = path.basename(fileName);
  const fullPath = path.join(CMS_UPLOADS_DIR, safeName);
  try {
    await fs.unlink(fullPath);
    return true;
  } catch {
    return false;
  }
}

/* ==========================================================================
   DASHBOARD STATS
   ========================================================================== */

export async function getCmsDashboardStats(): Promise<CmsDashboardStats> {
  const [pages, blogs, integrations, caseStudies, pricing, leads, media] =
    await Promise.all([
      getAllCmsPages(),
      getAllCmsBlogPosts({ includeDrafts: true }),
      getAllCmsIntegrations(),
      getAllCmsCaseStudies(),
      getCmsPricingPlans(),
      getCmsLeads(),
      listCmsMedia(),
    ]);

  const draftBlogs = blogs.filter((b) => b.status === 'draft').length;
  return {
    totalPages: pages.length,
    totalBlogs: blogs.length,
    publishedBlogs: blogs.length - draftBlogs,
    draftBlogs,
    totalIntegrations: integrations.length,
    totalCaseStudies: caseStudies.length,
    totalPricingPlans: pricing.length,
    newLeads: leads.filter((l) => l.status === 'new').length,
    totalLeads: leads.length,
    totalMedia: media.length,
  };
}
