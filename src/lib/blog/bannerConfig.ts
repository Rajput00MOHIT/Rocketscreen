export type BannerScreenType =
  | 'comparison'
  | 'crm'
  | 'analytics'
  | 'project'
  | 'facility'
  | 'industry'
  | 'media'
  | 'control';

export interface BannerGradient {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
  c1: string;
  c2: string;
  c3: string;
}

export interface BlogBannerConfig {
  seed: number;
  gradient: BannerGradient;
  headlineLines: string[];
  subtitle: string;
  screenType: BannerScreenType;
  entity: string;
  bottomLabel: string;
}

const GRADIENTS: readonly BannerGradient[] = [
  { x1: '0%', y1: '0%', x2: '100%', y2: '100%', c1: '#E11D8B', c2: '#EF5572', c3: '#F78A5B' },
  { x1: '10%', y1: '0%', x2: '90%', y2: '100%', c1: '#D81B7E', c2: '#EE4D7E', c3: '#FB8C60' },
  { x1: '0%', y1: '20%', x2: '100%', y2: '80%', c1: '#C91878', c2: '#E9456E', c3: '#F97B4F' },
  { x1: '0%', y1: '100%', x2: '100%', y2: '0%', c1: '#E4238C', c2: '#F26478', c3: '#FA9B64' },
  { x1: '15%', y1: '0%', x2: '85%', y2: '100%', c1: '#D01980', c2: '#E83F7A', c3: '#F4765C' },
  { x1: '0%', y1: '0%', x2: '100%', y2: '90%', c1: '#DC1E83', c2: '#EC5274', c3: '#F68D57' },
  { x1: '5%', y1: '10%', x2: '95%', y2: '95%', c1: '#C41672', c2: '#E7426F', c3: '#F78454' },
  { x1: '0%', y1: '50%', x2: '100%', y2: '50%', c1: '#DF1D87', c2: '#EE5B75', c3: '#F8915E' },
];

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function detectAppOrCompetitor(slug: string, title: string) {
  const t = `${slug} ${title}`.toLowerCase();
  const competitors: [string, string][] = [
    ['novisign', 'NoviSign'],
    ['raydiant', 'Raydiant'],
    ['screencloud', 'ScreenCloud'],
    ['rise-vision', 'Rise Vision'],
    ['screenly', 'Screenly'],
    ['yodeck', 'Yodeck'],
    ['xibo', 'Xibo'],
    ['telemetrytv', 'TelemetryTV'],
    ['optisigns', 'OptiSigns'],
  ];
  for (const [k, label] of competitors) {
    if (t.includes(k)) return { type: 'competitor' as const, name: label };
  }

  const apps: [string, string][] = [
    ['power-bi', 'Power BI'],
    ['powerbi', 'Power BI'],
    ['salesforce', 'Salesforce'],
    ['tableau', 'Tableau'],
    ['databox', 'Databox'],
    ['klipfolio', 'Klipfolio'],
    ['zoho-analytics', 'Zoho Analytics'],
    ['cyfe', 'Cyfe'],
    ['quicksight', 'QuickSight'],
    ['grafana', 'Grafana'],
    ['asana', 'Asana'],
    ['trello', 'Trello'],
    ['jira', 'Jira'],
    ['monday', 'monday.com'],
    ['confluence', 'Confluence'],
    ['servicenow', 'ServiceNow'],
    ['zendesk', 'Zendesk'],
    ['canva', 'Canva'],
    ['slack', 'Slack'],
    ['google-calendar', 'Google Calendar'],
    ['google-drive', 'Google Drive'],
    ['calendly', 'Calendly'],
    ['youtube', 'YouTube'],
    ['vimeo', 'Vimeo'],
    ['abc-news', 'ABC News'],
    ['bbc-news', 'BBC News'],
    ['cnn-news', 'CNN News'],
    ['windy', 'Windy Weather'],
    ['zapier', 'Zapier'],
    ['hubspot', 'HubSpot'],
    ['screenful', 'Screenful'],
  ];
  for (const [k, label] of apps) {
    if (t.includes(k)) return { type: 'app' as const, name: label };
  }
  return { type: 'general' as const, name: 'RocketScreens' };
}

function buildHeadlineLines(title: string): string[] {
  const clean = title
    .replace(/\s*\|\s*RocketScreens.*$/i, '')
    .replace(/:\s*\d+\s+Digital Signage Platforms Compared/i, '')
    .replace(/\s+in\s+202\d$/i, '')
    .trim();

  const words = clean.split(/\s+/);
  if (words.length <= 3) return [clean];

  const target = Math.min(clean.length / 2, 24);
  let line1 = '';
  let i = 0;
  while (
    i < words.length &&
    (line1.length + words[i].length + 1 <= target + 4 || line1 === '')
  ) {
    line1 = line1 ? `${line1} ${words[i]}` : words[i];
    i++;
  }
  let line2 = words.slice(i).join(' ');
  if (line2.length > 26) {
    line2 = line2.slice(0, 24).trimEnd() + '...';
  }
  if (!line2) return [line1];
  return [line1, line2];
}

export function getBlogBannerConfig(post: {
  slug: string;
  title: string;
  category: string;
  excerpt?: string;
  metaDescription?: string;
}): BlogBannerConfig {
  const seed = hashStr(post.slug);
  const gradient = GRADIENTS[seed % GRADIENTS.length];
  const text = `${post.slug} ${post.title} ${post.category}`.toLowerCase();
  const entityInfo = detectAppOrCompetitor(post.slug, post.title);

  let screenType: BannerScreenType = 'control';
  let entity = 'Screen Control';
  let bottomLabel = 'Digital Signage';

  if (text.includes('alternative') || entityInfo.type === 'competitor') {
    screenType = 'comparison';
    entity = entityInfo.name !== 'RocketScreens' ? entityInfo.name : 'Legacy Signage';
    bottomLabel = `${entityInfo.name !== 'RocketScreens' ? entityInfo.name : 'Signage'} Comparison`;
  } else if (/salesforce|hubspot|sales-tv|leaderboard|rocketrankings|rocket-rankings/.test(text)) {
    screenType = 'crm';
    entity = entityInfo.name !== 'RocketScreens' ? entityInfo.name : 'Sales KPIs';
    bottomLabel = entityInfo.name !== 'RocketScreens' ? `${entityInfo.name} TV` : 'Sales Leaderboard';
  } else if (/power-bi|powerbi|tableau|databox|klipfolio|zoho|cyfe|quicksight|grafana|bi-dashboard|kpi|reporting|analytics/.test(text)) {
    screenType = 'analytics';
    entity = entityInfo.name !== 'RocketScreens' ? entityInfo.name : 'BI Analytics';
    bottomLabel = entityInfo.name !== 'RocketScreens' ? `${entityInfo.name} Dashboards` : 'Live Analytics';
  } else if (/asana|trello|jira|monday|confluence|servicenow|zendesk|project|sprint|kanban|backlog/.test(text)) {
    screenType = 'project';
    entity = entityInfo.name !== 'RocketScreens' ? entityInfo.name : 'Project Board';
    bottomLabel = entityInfo.name !== 'RocketScreens' ? `${entityInfo.name} Sync` : 'Team Workflow';
  } else if (/healthcare|patient|clinic|hospital|school|universit|campus|education|retail|store|restaurant|hospitality|worship|church/.test(text)) {
    screenType = 'industry';
    if (/health|patient|clinic/.test(text)) entity = 'Healthcare';
    else if (/school|universit|campus|education/.test(text)) entity = 'Education';
    else if (/retail|store|e-commerce|ecommerce/.test(text)) entity = 'Retail';
    else if (/hospitality|hotel|restaurant/.test(text)) entity = 'Hospitality';
    else if (/worship|church/.test(text)) entity = 'Community';
    else entity = 'Industry Signage';
    bottomLabel = `${entity} Signage`;
  } else if (/facility|manufacturing|logistic|transport|energy|automotive|operations|enterprise|multi-location/.test(text)) {
    screenType = 'facility';
    if (/facility/.test(text)) entity = 'Facility Ops';
    else if (/manufacturing/.test(text)) entity = 'Manufacturing';
    else if (/logistic|transport/.test(text)) entity = 'Logistics';
    else if (/energy/.test(text)) entity = 'Energy Ops';
    else entity = 'Operations';
    bottomLabel = `${entity} TV`;
  } else if (/canva|youtube|vimeo|news|weather|windy|calendar|calendly|countdown|day-counter|slack/.test(text)) {
    screenType = 'media';
    entity = entityInfo.name !== 'RocketScreens' ? entityInfo.name : 'Live Content';
    bottomLabel = entityInfo.name !== 'RocketScreens' ? `${entityInfo.name} App` : 'Dynamic Feeds';
  } else if (/communication|remote|hybrid|employee|team|workplace|alignment|culture/.test(text)) {
    screenType = 'control';
    entity = 'Team Comms';
    bottomLabel = 'Team Alignment';
  }

  const rawSub = (post.metaDescription || post.excerpt || '').replace(/\s+/g, ' ').trim();
  const subtitle =
    rawSub.length >= 24
      ? rawSub.length > 62
        ? rawSub.slice(0, 59).trimEnd() + '...'
        : rawSub
      : `${entity} workflows built for live workplace screens`;

  return {
    seed,
    gradient,
    headlineLines: buildHeadlineLines(post.title),
    subtitle,
    screenType,
    entity,
    bottomLabel,
  };
}
