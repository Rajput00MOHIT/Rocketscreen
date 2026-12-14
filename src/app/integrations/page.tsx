import type { Metadata } from 'next';
import React from 'react';
import {
  IntegrationHero,
  IntegrationCategories,
  ExploreIntegrations,
} from '@/components/integrations';
import { FAQSection } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';

export const metadata: Metadata = {
  title: 'Digital Signage Integrations: Salesforce, Power BI & More | RocketScreens',
  description:
    'Show live Salesforce, Power BI, Tableau, Asana, Jira, Google and Microsoft content on any TV. Browse RocketScreens integrations by category.',
  openGraph: {
    title: 'RocketScreens integrations',
    description: 'Live data from your business apps on every screen.',
    type: 'website',
  },
};

const INTEGRATIONS_FAQ_ITEMS = [
  {
    id: 'which-apps',
    question: 'Which apps does RocketScreens integrate with?',
    answer:
      'Salesforce, HubSpot, Power BI, Tableau, Looker Studio, Asana, Trello, Jira, monday.com, Google Workspace, Microsoft 365, Slack, Microsoft Teams, Zendesk, ServiceNow, Datadog and many more — see the full directory.',
  },
  {
    id: 'automatic-updates',
    question: 'Do dashboards update automatically?',
    answer:
      'Yes. RocketScreens shows the live dashboard or report from the connected app, so screens reflect the latest data without exports.',
  },
  {
    id: 'security-credentials',
    question: 'Do I need to share passwords or make reports public?',
    answer:
      "For Power BI, RocketScreens connects through your account so you don't share credentials or create public links.",
  },
  {
    id: 'pro-tier-apps',
    question: 'Which integrations need a paid tier?',
    answer:
      'Pro apps — including Salesforce, Power BI, Tableau, Asana, Trello and Jira — are included on Professional and Enterprise.',
  },
  {
    id: 'custom-integrations',
    question: 'Can you build an integration we need?',
    answer:
      'Custom integrations are available on Enterprise. RocketScreens has built integrations for customers before, such as SQL Server reporting for Dumb Friends League.',
  },
] as const;

export default function IntegrationsPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Planned Section Order for Integrations Page:
            1. IntegrationHero
            2. IntegrationCategories (Explore Integrations by Category)
            3. ExploreIntegrations (Search, filter tabs, integration cards)
            4. FAQSection (Everything you need to know + Still have question? CTA - Reused)
            5. Footer (Global shared footer - Reused)
        */}
        <IntegrationHero />
        <IntegrationCategories />
        <ExploreIntegrations />
        <FAQSection items={INTEGRATIONS_FAQ_ITEMS} />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}

