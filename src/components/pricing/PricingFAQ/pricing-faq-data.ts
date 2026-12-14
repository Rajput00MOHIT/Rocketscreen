import { FAQItemData } from '@/components/marketing/FAQ';

export const PRICING_FAQ_ITEMS: readonly FAQItemData[] = [
  {
    id: 'free-trial',
    question: 'Is there a free trial?',
    answer:
      'Yes. Every plan starts with a 14-day free trial, no credit card required. You can invite your team during the trial.',
  },
  {
    id: 'pricing-based-on-screens',
    question: 'How is pricing calculated?',
    answer:
      'Standard and Professional are priced per screen per month. Annual billing lowers the per-screen price. Enterprise is quoted based on screen count and requirements, with a minimum number of screens.',
  },
  {
    id: 'standard-vs-professional',
    question: "What's the difference between Standard and Professional?",
    answer:
      'Professional adds WebTV players, schedules, announcements, Pro apps (such as Salesforce, Power BI and Tableau), up to 5 workspaces, up to 50 CMS users, 10 GB storage and chat support.',
  },
  {
    id: 'which-apps-are-pro',
    question: 'Which apps are "Pro"?',
    answer:
      'Pro apps are marked in the app directory. They include Salesforce, Power BI, Tableau, Asana, Trello, Jira Issues and Canva.',
  },
  {
    id: 'custom-enterprise-pricing',
    question: 'What does Enterprise include?',
    answer:
      'Everything in Professional plus SSO, white-label, API access, custom integrations, dedicated single-tenant or bring-your-own-cloud environments, 50 GB storage, unlimited users and workspaces, and a dedicated success team.',
  },
] as const;

