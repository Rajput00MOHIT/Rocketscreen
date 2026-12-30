'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui';
import { PRICING_PLANS, BillingCycle, PricingPlan } from './pricing-data';
import { BillingToggle } from './BillingToggle';
import { PricingCard } from './PricingCard';
import './pricing.css';

export interface PricingSectionProps {
  className?: string;
  plans?: readonly PricingPlan[];
}

export function PricingSection({
  className = '',
  plans = PRICING_PLANS,
}: PricingSectionProps = {}) {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');

  return (
    <section
      aria-label="Simple pricing for every screen"
      className={`pricing-section ${className}`.trim()}
      id="pricing"
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className="pricing-heading-wrapper">
          <h2 className="pricing-heading-title">
            <span className="pricing-heading-line">Simple pricing for</span>
            <span className="pricing-heading-line">every screen</span>
          </h2>
        </div>

        {/* Monthly / Yearly Billing Toggle */}
        <BillingToggle
          billingCycle={billingCycle}
          onChange={setBillingCycle}
        />

        {/* 3-Column Pricing Grid */}
        <div className="pricing-grid">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              billingCycle={billingCycle}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
