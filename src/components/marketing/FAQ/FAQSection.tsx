'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui';
import { FAQ_ITEMS, type FAQItemData } from './faq-data';
import { FAQItem } from './FAQItem';
import { SupportCTA } from './SupportCTA';
import './faq.css';

export interface FAQSectionProps {
  items?: readonly FAQItemData[];
  headingLine1?: string;
  headingLine2?: string;
  className?: string;
  defaultOpenIndex?: number | null;
}

export function FAQSection({
  items = FAQ_ITEMS,
  headingLine1 = 'Everything you need to',
  headingLine2 = 'know about RocketScreens.',
  className = '',
  defaultOpenIndex = 0,
}: FAQSectionProps = {}) {
  // First FAQ expanded by default as requested in Section specifications
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(defaultOpenIndex);

  const handleToggle = (index: number) => {
    setOpenFAQIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      aria-label="Frequently Asked Questions"
      className={`faq-section ${className}`.trim()}
      id="faq"
    >
      <Container size="xl">
        {/* Section Heading */}
        <div className="faq-heading-wrapper">
          <h2 className="faq-heading-title">
            <span className="faq-heading-line">{headingLine1}</span>
            <span className="faq-heading-line">{headingLine2}</span>
          </h2>
        </div>

        {/* 5-Item FAQ Accordion List */}
        <div className="faq-container" role="region" aria-label="FAQ Accordion">
          {items.map((item, index) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={openFAQIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>

        {/* Bottom Support CTA Panel */}
        <SupportCTA />
      </Container>
    </section>
  );
}
