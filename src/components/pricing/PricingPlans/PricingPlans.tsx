'use client';

import React from 'react';
import { PricingSection, PricingSectionProps } from '@/components/marketing/Pricing';

export type PricingPlansProps = PricingSectionProps;

export function PricingPlans(props: PricingPlansProps) {
  return <PricingSection {...props} />;
}

