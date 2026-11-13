import { FAQItemData } from '@/components/marketing/FAQ';

export const PRICING_FAQ_ITEMS: readonly FAQItemData[] = [
  {
    id: 'free-trial',
    question: 'Does RocketScreens offer a free trial?',
    answer:
      'Yes, RocketScreens offers a 14-day free trial without requiring credit card details.',
  },
  {
    id: 'standard-vs-professional',
    question: 'What is the difference between Standard and Professional?',
    answer:
      'The Standard plan provides essential digital signage features for managing screens, players, and content. The Professional plan includes everything in Standard, plus web players, scheduling, announcements, premium apps, additional workspaces, and expanded CMS user capacity.',
  },
  {
    id: 'custom-enterprise-pricing',
    question: 'Does RocketScreens offer custom Enterprise pricing?',
    answer:
      "Yes. RocketScreens offers custom Enterprise pricing tailored to your organization's requirements, including advanced security, customization, integrations, dedicated environments, and dedicated support.",
  },
  {
    id: 'pricing-based-on-screens',
    question: 'Is pricing based on the number of screens?',
    answer:
      "RocketScreens pricing is based on the selected plan and its screen licensing requirements. Enterprise pricing may vary depending on your organization's needs.",
  },
  {
    id: 'connect-business-applications',
    question: 'Can I connect business applications to RocketScreens?',
    answer:
      'Yes. RocketScreens supports business application integrations, allowing you to bring information from connected tools directly to your digital signage screens. Available integrations depend on your selected plan.',
  },
] as const;

