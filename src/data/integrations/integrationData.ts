import salesforceLogo from '@/assets/product/app-integration/icons/salesforce.png';
import powerBiLogo from '@/assets/product/app-integration/icons/power-bi.png';
import tableauLogo from '@/assets/product/app-integration/icons/tableau.png';
import asanaLogo from '@/assets/product/app-integration/icons/asana.png';
import canvaLogo from '@/assets/product/app-integration/icons/canva.png';
import trelloLogo from '@/assets/product/app-integration/icons/trello.png';
import jiraLogo from '@/assets/product/app-integration/icons/jira.png';
import googleDriveLogo from '@/assets/product/app-integration/icons/google-drive.png';
import powerBiOverviewImg from '@/assets/Integration logo/intigration /power bi/Turn data into.png';
import powerBiFeaturesImg from '@/assets/Integration logo/intigration /power bi/Powerful power bi.png';
import powerBiSetupPosterImg from '@/assets/Integration logo/intigration /power bi/setup in less then.png';
import powerBiVideoLastImg from '@/assets/Integration logo/intigration /power bi/video player last.png';

import type { IntegrationDetailConfig, IntegrationSlug } from './types';

const DEFAULT_CTA: IntegrationDetailConfig['cta'] = {
  heading: 'Start Your Free Trial',
  subheading: '14 days free',
  note: 'No credit card required.',
  buttonLabel: 'Start Free Trial',
  buttonHref: '/free-trial',
};

export const INTEGRATIONS_DETAIL_MAP: Record<IntegrationSlug, IntegrationDetailConfig> = {
  'power-bi': {
    slug: 'power-bi',
    name: 'Power BI',
    category: 'Reporting',
    tier: 'PRO',
    shortDescription:
      'Display live Power BI reports, dashboards, and tiles on workplace TVs with RocketScreens.',
    logo: {
      src: powerBiLogo,
      alt: 'Microsoft Power BI logo',
      iconKey: 'power-bi',
      centerInMockup: true,
    },
    hero: {
      badge: 'Power BI Integration',
      heading: 'Bring Your Data to Every Screen',
      headingLines: ['Bring Your Data to', 'Every Screen'],
      description: 'Display live Power BI reports and dashboards on TVs with RocketScreens.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Turn Data Into Decisions',
      sectionHeadingLines: ['Turn Data Into', 'Decisions'],
      heading: 'Turn Data into Actionable Insights',
      headingLines: ['Turn Data into', 'Actionable Insights'],
      description:
        'Display live Power BI dashboards on workplace screens to keep teams informed and drive smarter decisions.',
      highlights: [
        { label: 'Effortless Setup', iconKey: 'setup' },
        { label: 'Real-Time Updates', iconKey: 'realtime' },
        { label: 'Interactive Reports', iconKey: 'reports' },
        { label: 'Cost Efficiency', iconKey: 'efficiency' },
      ],
      image: {
        src: powerBiOverviewImg,
        alt: 'Power BI Sales Report dashboard displayed on a widescreen TV',
      },
    },
    features: {
      heading: 'Powerful Power BI Integration Features',
      headingLines: ['Powerful Power BI', 'Integration Features'],
      description:
        'Simplify data sharing with secure, real-time Power BI dashboards on your workplace screens.',
      items: [
        { label: 'Easy Integration', iconKey: 'integration' },
        { label: 'Quick Publishing', iconKey: 'publish' },
        { label: 'Live Insights', iconKey: 'insights' },
        { label: 'Secure Access', iconKey: 'security' },
      ],
      image: {
        src: powerBiFeaturesImg,
        alt: 'Power BI Executive Metrics Dashboard displayed on a widescreen TV',
      },
    },
    setupVideo: {
      heading: 'Setup in less than 2 minutes',
      description:
        'Watch how simple and fast it is to setup your Power BI reports on your screens all in under two minutes!',
      durationLabel: 'Under 2 minutes',
      posterImage: {
        src: powerBiSetupPosterImg,
        alt: 'RocketScreens Power BI 2-minute setup tutorial preview',
      },
      isVideoAvailable: false,
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      headingLines: ['All Your Business Apps.', 'One Screen.'],
      requirements: ['Active Power BI account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Reporting & Analytics',
        'Updates & Announcements',
        'Project Management',
        'Awards & Recognition',
        'Team Gamification',
        'News, Media, or Entertainment',
        'Content or Graphic Design',
      ],
    },
    videoDemo: {
      thumbnail: {
        src: powerBiVideoLastImg,
        alt: 'Power BI integration video walkthrough preview',
      },
      playButtonLabel: 'Play Power BI integration demonstration video',
      title: 'Power BI Integration Walkthrough',
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Power BI Digital Signage Integration | RocketScreens',
      description:
        'Display live Power BI reports and dashboards on workplace TVs without sharing credentials or public links.',
    },
    legacyPaths: ['/powerbi', '/apps-powerbi'],
  },

  salesforce: {
    slug: 'salesforce',
    name: 'Salesforce',
    category: 'CRM',
    tier: 'PRO',
    shortDescription:
      'Show live Salesforce dashboards, reports, and sales leaderboards on office screens automatically.',
    logo: {
      src: salesforceLogo,
      alt: 'Salesforce logo',
      iconKey: 'salesforce',
      centerInMockup: true,
    },
    hero: {
      badge: 'Salesforce Integration',
      heading: 'Put Live Salesforce Metrics on Every Screen',
      description:
        'Broadcast real-time Salesforce dashboards, pipeline reports, and team leaderboards across your workplace TVs.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Align Every Sales Team',
      heading: 'Real-Time CRM Visibility Across Your Floor',
      description:
        'Keep revenue teams focused on pipeline health, closed deals, and key KPIs without manual exports.',
      highlights: [
        'Live CRM Dashboards',
        'Automated Refresh',
        'Team Leaderboards',
        'Multi-Screen Sync',
      ],
    },
    features: {
      heading: 'Salesforce Integration Capabilities',
      description:
        'Connect your Salesforce workspace securely and route live reports to any screen or channel.',
      items: [
        'OAuth Account Connection',
        'Scheduled Channel Rotation',
        'Role-Safe Display',
        'Instant Cloud Updates',
      ],
    },
    setupVideo: {
      heading: 'Connect Salesforce in Minutes',
      description:
        'See how quickly you can authenticate Salesforce and publish live dashboards to your displays.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Salesforce account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Sales Pipeline Tracking',
        'Team Gamification & Leaderboards',
        'Executive KPI Displays',
        'Revenue Operations',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Salesforce Digital Signage Integration | RocketScreens',
      description:
        'Display live Salesforce dashboards and sales leaderboards on office TVs with RocketScreens.',
    },
    legacyPaths: ['/salesforce'],
  },

  tableau: {
    slug: 'tableau',
    name: 'Tableau',
    category: 'Reporting',
    tier: 'PRO',
    shortDescription:
      'Put live Tableau workbooks and visual analytics on office TVs with automatic refresh.',
    logo: {
      src: tableauLogo,
      alt: 'Tableau logo',
      iconKey: 'tableau',
      centerInMockup: true,
    },
    hero: {
      badge: 'Tableau Integration',
      heading: 'Turn Tableau Views Into Shared Screen Intelligence',
      description:
        'Display live Tableau dashboards and visual analytics on digital signage across your organization.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Shared Visual Analytics',
      heading: 'Make Complex Data Easy to Act On',
      description:
        'Bring Tableau workbooks out of browser tabs and onto shared displays where teams can track progress together.',
      highlights: [
        'Live Workbook Views',
        'Scheduled Refresh',
        'Multi-Location Support',
        'Zero Credential Sharing',
      ],
    },
    features: {
      heading: 'Tableau Integration Capabilities',
      description:
        'Publish Tableau dashboards to channels and manage what each office or department sees.',
      items: [
        'Direct Workspace Link',
        'Channel Scheduling',
        'High-Resolution Rendering',
        'Centralized Control',
      ],
    },
    setupVideo: {
      heading: 'Setup Tableau on Your Screens',
      description:
        'Follow a quick walkthrough to connect Tableau views and assign them to RocketScreens players.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Tableau account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Reporting & Analytics',
        'Operations Monitoring',
        'Executive Briefings',
        'Department KPIs',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Tableau Digital Signage Integration | RocketScreens',
      description:
        'Display live Tableau dashboards and analytics on workplace TVs with RocketScreens.',
    },
    legacyPaths: ['/apps-tableau'],
  },

  asana: {
    slug: 'asana',
    name: 'Asana',
    category: 'Project Management',
    tier: 'PRO',
    shortDescription:
      'Show Asana projects, task boards, and milestone progress on shared team displays.',
    logo: {
      src: asanaLogo,
      alt: 'Asana logo',
      iconKey: 'asana',
      centerInMockup: true,
    },
    hero: {
      badge: 'Asana Integration',
      heading: 'Keep Every Project Visible in Real Time',
      description:
        'Display Asana projects, sprint tasks, and team milestones on office TVs with RocketScreens.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Clear Project Alignment',
      heading: 'Track Deliverables Without Extra Status Meetings',
      description:
        'Surface live Asana boards and project timelines so every team member stays aligned on priorities.',
      highlights: [
        'Live Task Boards',
        'Milestone Visibility',
        'Automatic Sync',
        'Cross-Team Clarity',
      ],
    },
    features: {
      heading: 'Asana Integration Capabilities',
      description:
        'Connect Asana projects to RocketScreens channels and rotate updates alongside company announcements.',
      items: [
        'Project & Board Views',
        'Flexible Scheduling',
        'Real-Time Updates',
        'Simple Player Assignment',
      ],
    },
    setupVideo: {
      heading: 'Connect Asana in Minutes',
      description:
        'Learn how to add your Asana workspace and broadcast project boards to any screen.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Asana account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Project Management',
        'Sprint & Delivery Tracking',
        'Cross-Department Alignment',
        'Daily Standup Displays',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Asana Digital Signage Integration | RocketScreens',
      description:
        'Show Asana projects, tasks, and milestones on office TVs with RocketScreens.',
    },
    legacyPaths: ['/asana'],
  },

  canva: {
    slug: 'canva',
    name: 'Canva',
    category: 'Design Tool',
    tier: 'PRO',
    shortDescription:
      'Create polished signage graphics in Canva and publish them directly to your RocketScreens displays.',
    logo: {
      src: canvaLogo,
      alt: 'Canva logo',
      iconKey: 'canva',
      centerInMockup: true,
    },
    hero: {
      badge: 'Canva Integration',
      heading: 'Design in Canva. Publish to Every Screen.',
      description:
        'Bring custom announcements, menus, and branded visuals from Canva straight to your digital signage.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'On-Brand Visuals',
      heading: 'Studio-Quality Signage Without Bottlenecks',
      description:
        'Empower marketing and operations teams to update screen graphics in Canva and push them live in seconds.',
      highlights: [
        'Direct Design Workflow',
        'Crisp Display Output',
        'Fast Content Updates',
        'Consistent Branding',
      ],
    },
    features: {
      heading: 'Canva Integration Capabilities',
      description:
        'Combine Canva creative assets with live dashboards and schedules inside RocketScreens.',
      items: [
        'Built-In Design Support',
        'Playlist & Channel Scheduling',
        'Multi-Screen Publishing',
        'Instant Revisions',
      ],
    },
    setupVideo: {
      heading: 'Publish Canva Designs to Screens',
      description:
        'See how to create and schedule Canva graphics across your RocketScreens players.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Canva account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Content & Graphic Design',
        'Company Announcements',
        'Digital Menus & Promotions',
        'Event Signage',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Canva Digital Signage Integration | RocketScreens',
      description:
        'Design signage visuals in Canva and publish directly to TVs with RocketScreens.',
    },
    legacyPaths: ['/canva', '/apps-canva'],
  },

  trello: {
    slug: 'trello',
    name: 'Trello',
    category: 'Project Management',
    tier: 'PRO',
    shortDescription:
      'Display live Trello Kanban boards on workplace TVs so teams see workflow status at a glance.',
    logo: {
      src: trelloLogo,
      alt: 'Trello logo',
      iconKey: 'trello',
      centerInMockup: true,
    },
    hero: {
      badge: 'Trello Integration',
      heading: 'Put Your Trello Boards on the Big Screen',
      description:
        'Share live Trello lists, cards, and workflow progress across team displays with RocketScreens.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Visual Workflow Tracking',
      heading: 'Keep Teams Moving Together',
      description:
        'Display Kanban boards where everyone can see blockers, active tasks, and completed work in real time.',
      highlights: [
        'Live Kanban Boards',
        'Automatic Card Updates',
        'Zero Manual Exports',
        'Team-Wide Visibility',
      ],
    },
    features: {
      heading: 'Trello Integration Capabilities',
      description:
        'Select any Trello board, connect it securely, and schedule it on one or more displays.',
      items: [
        'Board Selection',
        'Real-Time Sync',
        'Channel Rotation',
        'Remote Screen Control',
      ],
    },
    setupVideo: {
      heading: 'Display Trello Boards in Minutes',
      description:
        'Watch how to connect Trello to RocketScreens and publish live Kanban boards.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Trello account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Project Management',
        'Operations Queues',
        'Production & Support Boards',
        'Team Standups',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Trello Digital Signage Integration | RocketScreens',
      description:
        'Display live Trello Kanban boards on workplace TVs with RocketScreens.',
    },
    legacyPaths: ['/trello'],
  },

  jira: {
    slug: 'jira',
    name: 'Jira',
    category: 'Project Management',
    tier: 'PRO',
    shortDescription:
      'Show live Jira issues, sprint status, priority, and assignees on engineering and ops screens.',
    logo: {
      src: jiraLogo,
      alt: 'Atlassian Jira logo',
      iconKey: 'jira',
      centerInMockup: true,
    },
    hero: {
      badge: 'Jira Integration',
      heading: 'Surface Live Jira Sprints on Team Screens',
      description:
        'Display Jira issue queues, sprint progress, priorities, and blockers on office TVs with RocketScreens.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Engineering & Ops Visibility',
      heading: 'Spot Blockers Before They Slow Delivery',
      description:
        'Give product, engineering, and IT teams continuous visibility into active sprints and high-priority tickets.',
      highlights: [
        'Live Issue Queues',
        'Sprint Progress Tracking',
        'Priority & Assignee Views',
        'Automatic Refresh',
      ],
    },
    features: {
      heading: 'Jira Integration Capabilities',
      description:
        'Connect Jira securely and tailor which boards or filters appear on each team display.',
      items: [
        'Board & Filter Support',
        'Secure Cloud Auth',
        'Scheduled Playlists',
        'Multi-Office Sync',
      ],
    },
    setupVideo: {
      heading: 'Setup Jira on Your Displays',
      description:
        'Walk through connecting your Jira instance and displaying live sprint boards.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Jira account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Project Management',
        'Engineering Sprint Boards',
        'IT & Support Triage',
        'Release Monitoring',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Jira Digital Signage Integration | RocketScreens',
      description:
        'Show live Jira issues, sprint status, and priorities on team TVs with RocketScreens.',
    },
    legacyPaths: ['/jira-issues'],
  },

  'google-drive': {
    slug: 'google-drive',
    name: 'Google Drive',
    category: 'File Storage',
    tier: 'FREE',
    shortDescription:
      'Display images, slides, and documents from any Google Drive folder directly on your screens.',
    logo: {
      src: googleDriveLogo,
      alt: 'Google Drive logo',
      iconKey: 'google-drive',
      centerInMockup: true,
    },
    hero: {
      badge: 'Google Drive Integration',
      heading: 'Turn Google Drive Folders Into Live Displays',
      description:
        'Automatically showcase photos, announcements, and presentations stored in Google Drive on any screen.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Simple Cloud Publishing',
      heading: 'Update Screens Simply by Dropping Files in a Folder',
      description:
        'Let anyone on your team update digital signage by adding or removing files in a connected Google Drive folder.',
      highlights: [
        'Folder-Based Sync',
        'Supports Slides & Media',
        'Instant Cloud Updates',
        'No Extra Design Tools Required',
      ],
    },
    features: {
      heading: 'Google Drive Integration Capabilities',
      description:
        'Connect your Google account and map Drive folders directly to RocketScreens channels.',
      items: [
        'Automatic Folder Sync',
        'Slide & Image Playback',
        'Timed Playlists',
        'Centralized Permissions',
      ],
    },
    setupVideo: {
      heading: 'Connect Google Drive in Minutes',
      description:
        'Learn how to link a Google Drive folder and display its files across your screens.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Google Drive account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Updates & Announcements',
        'Team Photo Galleries',
        'Shared Presentations',
        'Campus & Lobby Signage',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Google Drive Digital Signage Integration | RocketScreens',
      description:
        'Display files, slides, and images from Google Drive folders on TVs with RocketScreens.',
    },
    legacyPaths: ['/google-drive'],
  },

  powerpoint: {
    slug: 'powerpoint',
    name: 'PowerPoint',
    category: 'Documents',
    tier: 'FREE',
    shortDescription:
      'Publish Microsoft PowerPoint decks and presentations across your digital signage screens.',
    logo: {
      alt: 'Microsoft PowerPoint logo',
      iconKey: 'powerpoint',
      centerInMockup: true,
    },
    hero: {
      badge: 'PowerPoint Integration',
      heading: 'Bring PowerPoint Presentations to Every Screen',
      description:
        'Turn existing PowerPoint slide decks into automated digital signage loops with RocketScreens.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Reuse Existing Decks',
      heading: 'Share Presentations Without USB Drives',
      description:
        'Upload or sync PowerPoint presentations centrally and keep every lobby, hall, and office screen current.',
      highlights: [
        'Automated Slide Loops',
        'Centralized Updates',
        'Multi-Screen Scheduling',
        'Crisp Display Rendering',
      ],
    },
    features: {
      heading: 'PowerPoint Integration Capabilities',
      description:
        'Combine PowerPoint decks with live data apps in a single RocketScreens playlist.',
      items: [
        'Slide Timing Controls',
        'Cloud Content Management',
        'Daypart Scheduling',
        'Remote Deployment',
      ],
    },
    setupVideo: {
      heading: 'Publish PowerPoint to Your Screens',
      description:
        'See how fast it is to upload and schedule PowerPoint presentations with RocketScreens.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['PowerPoint presentation files or Microsoft 365 account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Updates & Announcements',
        'Lobby & Welcome Screens',
        'Training & Internal Comms',
        'Event Schedules',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'PowerPoint Digital Signage Integration | RocketScreens',
      description:
        'Display and schedule Microsoft PowerPoint presentations on digital signage with RocketScreens.',
    },
    legacyPaths: ['/apps-powerpoint'],
  },

  databox: {
    slug: 'databox',
    name: 'Databox',
    category: 'Reporting',
    tier: 'PRO',
    shortDescription:
      'Display live Databox KPI scorecards and performance dashboards on office TVs.',
    logo: {
      alt: 'Databox logo',
      iconKey: 'databox',
      centerInMockup: true,
    },
    hero: {
      badge: 'Databox Integration',
      heading: 'Broadcast Live Databox KPIs Everywhere',
      description:
        'Keep marketing, sales, and leadership teams aligned with real-time Databox dashboards on shared screens.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Unified KPI Tracking',
      heading: 'Turn Performance Metrics Into Daily Momentum',
      description:
        'Show Databox scorecards across team areas so everyone tracks goals, trends, and milestones in real time.',
      highlights: [
        'Real-Time Scorecards',
        'Automated Refresh',
        'Multi-Metric Views',
        'Zero Manual Reporting',
      ],
    },
    features: {
      heading: 'Databox Integration Capabilities',
      description:
        'Connect Databox dashboards to RocketScreens channels and manage display schedules from one place.',
      items: [
        'Live Databoard Sync',
        'Channel Playlists',
        'Secure Access',
        'Multi-Location Support',
      ],
    },
    setupVideo: {
      heading: 'Connect Databox to RocketScreens',
      description:
        'Follow a short walkthrough to display live Databox metrics on your office TVs.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Databox account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Reporting & Analytics',
        'Marketing & Growth KPIs',
        'Executive Dashboards',
        'Team Alignment',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Databox Digital Signage Integration | RocketScreens',
      description:
        'Display live Databox KPI dashboards on workplace TVs with RocketScreens.',
    },
    legacyPaths: ['/apps-databox'],
  },

  grafana: {
    slug: 'grafana',
    name: 'Grafana',
    category: 'Reporting',
    tier: 'PRO',
    shortDescription:
      'Display real-time Grafana observability, infrastructure, and operational dashboards on team screens.',
    logo: {
      alt: 'Grafana logo',
      iconKey: 'grafana',
      centerInMockup: true,
    },
    hero: {
      badge: 'Grafana Integration',
      heading: 'Put Real-Time Grafana Telemetry on Every Screen',
      description:
        'Monitor system health, uptime, and operational metrics continuously on NOC and engineering displays.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Continuous Observability',
      heading: 'Always-On Visibility for Engineering & Operations',
      description:
        'Keep infrastructure, latency, and incident metrics visible across your engineering floor without dedicated browser kiosks.',
      highlights: [
        'Live Telemetry Panels',
        'Automated Refresh',
        'Reliable Uptime',
        'Multi-Display Routing',
      ],
    },
    features: {
      heading: 'Grafana Integration Capabilities',
      description:
        'Connect Grafana dashboards securely and rotate operational views across team monitors.',
      items: [
        'Dashboard Playlist Support',
        'Authenticated Access',
        'Remote Player Management',
        'High-Density Charts',
      ],
    },
    setupVideo: {
      heading: 'Setup Grafana on Team Displays',
      description:
        'Watch how quickly you can publish live Grafana dashboards to RocketScreens players.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Grafana instance or Grafana Cloud account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Infrastructure Monitoring',
        'NOC & Incident Displays',
        'Manufacturing & IoT Telemetry',
        'DevOps Dashboards',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Grafana Digital Signage Integration | RocketScreens',
      description:
        'Display live Grafana telemetry and operational dashboards on TVs with RocketScreens.',
    },
    legacyPaths: ['/apps-grafana'],
  },

  klipfolio: {
    slug: 'klipfolio',
    name: 'Klipfolio',
    category: 'Reporting',
    tier: 'PRO',
    shortDescription:
      'Display live Klipfolio business dashboards and real-time metrics across workplace TVs.',
    logo: {
      alt: 'Klipfolio logo',
      iconKey: 'klipfolio',
      centerInMockup: true,
    },
    hero: {
      badge: 'Klipfolio Integration',
      heading: 'Share Live Klipfolio Dashboards Across Your Team',
      description:
        'Bring custom Klipfolio reports and KPIs out of spreadsheets and onto shared workplace screens.',
      primaryCtaLabel: 'Start Free Trial',
      primaryCtaHref: '/free-trial',
      secondaryCtaLabel: "Let's Talk",
      secondaryCtaHref: '/contact',
    },
    overview: {
      sectionHeading: 'Real-Time Business Metrics',
      heading: 'Keep Every Team Focused on What Moves the Needle',
      description:
        'Display Klipfolio dashboards on office TVs so teams can monitor performance trends throughout the day.',
      highlights: [
        'Live Klip Dashboards',
        'Automatic Sync',
        'Flexible Scheduling',
        'Centralized Management',
      ],
    },
    features: {
      heading: 'Klipfolio Integration Capabilities',
      description:
        'Route Klipfolio dashboards to department screens and combine them with announcements and other apps.',
      items: [
        'Direct Dashboard Connection',
        'Playlist Rotation',
        'Secure Display Access',
        'Multi-Screen Control',
      ],
    },
    setupVideo: {
      heading: 'Connect Klipfolio in Minutes',
      description:
        'See how to connect Klipfolio and broadcast live KPI dashboards on RocketScreens.',
      durationLabel: 'Quick setup',
    },
    businessApps: {
      heading: 'All Your Business Apps. One Screen.',
      requirements: ['Active Klipfolio account'],
      accessibility: ['Desktop and mobile'],
      useCases: [
        'Reporting & Analytics',
        'Department KPIs',
        'Executive Visibility',
        'Team Performance Tracking',
      ],
    },
    cta: DEFAULT_CTA,
    seo: {
      title: 'Klipfolio Digital Signage Integration | RocketScreens',
      description:
        'Display live Klipfolio dashboards and KPIs on workplace TVs with RocketScreens.',
    },
    legacyPaths: ['/apps-klipfolio'],
  },
};

export const INTEGRATIONS_DETAIL_LIST: readonly IntegrationDetailConfig[] =
  Object.values(INTEGRATIONS_DETAIL_MAP);
