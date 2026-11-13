'use client';

import React from 'react';
import { FAQSection } from '@/components/marketing/FAQ';
import { PRICING_FAQ_ITEMS } from './pricing-faq-data';

export interface PricingFAQProps {
  className?: string;
}

export function PricingFAQ({ className = '' }: PricingFAQProps) {
  return (
    <FAQSection
      items={PRICING_FAQ_ITEMS}
      defaultOpenIndex={0}
      className={className}
    />
  );
}

