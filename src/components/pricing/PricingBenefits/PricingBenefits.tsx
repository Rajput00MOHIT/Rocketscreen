'use client';

import React from 'react';
import { BenefitsSection, BenefitsSectionProps } from '@/components/marketing/Benefits';

export type PricingBenefitsProps = BenefitsSectionProps;

export function PricingBenefits(props: PricingBenefitsProps) {
  return <BenefitsSection {...props} />;
}

