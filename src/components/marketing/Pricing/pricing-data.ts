import { ROUTES } from '@/lib/constants/routes';

export type BillingCycle = 'monthly' | 'yearly';

export interface PricingPlanFeature {
  text: string;
  badge?: string; // e.g. '*' or '**' for footnotes if needed
}

export interface PricingPlan {
  id: 'standard' | 'professional' | 'enterprise';
  name: string;
  badge?: string;
  priceDisplay: {
    monthly: string;
    yearly: string;
  };
  periodDisplay: {
    monthly: string;
    yearly: string;
  };
  billingNote: {
    monthly: string;
    yearly: string;
  };
  description: string;
  cta: {
    label: string;
    href: string;
    variant: 'primary' | 'brand-outline';
  };
  featuresHeading: string;
  features: string[];
  supportingNote: string;
  isRecommended?: boolean;
}

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'standard',
    name: 'STANDARD',
    priceDisplay: {
      monthly: '$15',
      yearly: '$10',
    },
    periodDisplay: {
      monthly: '/screen/month',
      yearly: '/screen/month, billed annually',
    },
    billingNote: {
      monthly: 'Save 33% with annual billing',
      yearly: 'Save 33% with annual billing',
    },
    description:
      'For teams putting their first screens and dashboards live.',
    cta: {
      label: 'Start Free Trial',
      href: '/free-trial',
      variant: 'brand-outline',
    },
    featuresHeading: 'Standard includes',
    features: [
      'Physical and Desktop players',
      'Up to 10 CMS users',
      '1 workspace',
      '1 GB storage',
      'Up to 10 channels',
      'Up to 100 apps',
    ],
    supportingNote: 'Price per screen.',
  },
  {
    id: 'professional',
    name: 'PROFESSIONAL',
    badge: 'MOST POPULAR',
    isRecommended: true,
    priceDisplay: {
      monthly: '$25',
      yearly: '$20',
    },
    periodDisplay: {
      monthly: '/screen/month',
      yearly: '/screen/month, billed annually',
    },
    billingNote: {
      monthly: 'Save 20% with annual billing',
      yearly: 'Save 20% with annual billing',
    },
    description:
      'For growing teams that need scheduling, web players and premium apps.',
    cta: {
      label: 'Start Free Trial',
      href: '/free-trial',
      variant: 'primary',
    },
    featuresHeading: 'Everything in Standard, plus',
    features: [
      'WebTV players*',
      'Schedules',
      'Announcements',
      'Premium (Pro) apps',
      'Up to 5 workspaces',
      'Up to 50 CMS users',
      '10 GB storage',
      'All standard and Pro apps',
      'Chat support',
    ],
    supportingNote: 'Price per screen.',
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    priceDisplay: {
      monthly: 'Custom',
      yearly: 'Custom',
    },
    periodDisplay: {
      monthly: '',
      yearly: '',
    },
    billingNote: {
      monthly: 'Minimum screen count applies',
      yearly: 'Minimum screen count applies',
    },
    description:
      'For organizations that need SSO, white-label, dedicated environments and custom integrations.',
    cta: {
      label: 'Contact Sales',
      href: ROUTES.marketing.contact,
      variant: 'brand-outline',
    },
    featuresHeading: 'Everything in Professional, plus',
    features: [
      'Streams**',
      'SSO',
      'White-label',
      'Dedicated environments (single-tenant, BYOC)',
      'Custom integrations',
      'API access',
      'Unlimited CMS users, workspaces, channels and apps',
      '50 GB storage',
      'Dedicated success team',
    ],
    supportingNote: 'Billed annually. Minimum screens required.',
  },
] as const;
