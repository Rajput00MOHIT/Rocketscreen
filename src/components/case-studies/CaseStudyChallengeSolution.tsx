'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { Container } from '@/components/ui';
import { ComparisonCard } from '@/components/marketing/ProblemSolution/ComparisonCard';
import '@/components/marketing/ProblemSolution/problem-solution.css';
import type { CaseStudyConfig, CaseStudySlug } from '@/data/case-studies';

export interface CaseStudyChallengeSolutionProps {
  caseStudy: CaseStudyConfig;
}

function CustomerProblemPreview({ variantKey }: { variantKey: CaseStudySlug }) {
  const labels = {
    checkedup: {
      top: 'Salesforce Tabs',
      mid: 'Manual Gong / Plaques',
      bot: 'Remote Rep Updates',
    },
    dumbfriendsleague: {
      top: 'Paper Kennel Cards',
      mid: 'Legacy Signage Tool',
      bot: 'Disconnected SQL Reports',
    },
    tcwglobal: {
      top: 'Weekly Email Reports',
      mid: 'Manual Slide Decks',
      bot: 'Siloed Department Files',
    },
  }[variantKey];

  return (
    <div className="ps-preview-wrapper" aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 540 280"
        fill="none"
        className="ps-preview-image"
      >
        <rect x="24" y="16" width="492" height="248" rx="14" fill="#FFFFFF" stroke="#E5E7EB" />
        {/* Scattered disconnected cards */}
        <rect x="46" y="42" width="196" height="82" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect x="62" y="58" width="120" height="10" rx="5" fill="#CBD5E1" />
        <text x="62" y="92" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="600" fill="#475569">
          {labels.top}
        </text>
        <rect x="62" y="102" width="84" height="6" rx="3" fill="#E2E8F0" />

        <rect x="278" y="34" width="214" height="82" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect x="294" y="50" width="100" height="10" rx="5" fill="#CBD5E1" />
        <text x="294" y="84" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="600" fill="#475569">
          {labels.mid}
        </text>
        <rect x="294" y="94" width="110" height="6" rx="3" fill="#E2E8F0" />

        <rect x="148" y="148" width="244" height="90" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeDasharray="5 4" />
        <text x="270" y="186" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="600" fill="#64748B">
          {labels.bot}
        </text>
        <text x="270" y="208" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="11" fill="#94A3B8">
          Unconnected &amp; delayed updates
        </text>
      </svg>
    </div>
  );
}

function CustomerSolutionPreview({ variantKey }: { variantKey: CaseStudySlug }) {
  const uid = useId().replace(/:/g, '');
  const gradId = `cs-sol-${uid}`;

  const content = {
    checkedup: {
      title: 'RocketScreens • Salesforce Live TV',
      pill: 'Real-Time Wins',
      k1: 'Salesforce KPIs',
      k2: 'SDR Leaderboard',
      k3: 'Client Testimonials',
    },
    dumbfriendsleague: {
      title: 'RocketScreens • SQL Server Shelter Sync',
      pill: 'Live Kennel Board',
      k1: 'Open Kennels',
      k2: 'PPE Alerts',
      k3: 'Adoption Feed',
    },
    tcwglobal: {
      title: 'RocketScreens • Department Hub',
      pill: 'HubSpot + Canva',
      k1: 'Sales Metrics',
      k2: 'Marketing Canva',
      k3: 'Company News',
    },
  }[variantKey];

  return (
    <div className="ps-preview-wrapper" aria-hidden="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 540 280"
        fill="none"
        className="ps-preview-image"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FDF2F8" />
            <stop offset="100%" stopColor="#FFE4EC" />
          </linearGradient>
        </defs>
        <rect x="24" y="16" width="492" height="248" rx="14" fill={`url(#${gradId})`} />
        <rect x="48" y="34" width="444" height="212" rx="12" fill="#0B0B0F" />
        <rect x="58" y="44" width="424" height="192" rx="7" fill="#FFFFFF" />

        <text x="76" y="72" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#17171C">
          {content.title}
        </text>
        <rect x="356" y="56" width="110" height="22" rx="11" fill="#FCE7F3" />
        <text x="411" y="71" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="10.5" fontWeight="600" fill="#D91C8B">
          {content.pill}
        </text>

        <rect x="76" y="92" width="122" height="58" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="88" y="114" fontFamily="Inter, Arial, sans-serif" fontSize="10.5" fill="#64748B">
          Channel 01
        </text>
        <text x="88" y="134" fontFamily="Inter, Arial, sans-serif" fontSize="12" fontWeight="700" fill="#17171C">
          {content.k1}
        </text>

        <rect x="209" y="92" width="122" height="58" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="221" y="114" fontFamily="Inter, Arial, sans-serif" fontSize="10.5" fill="#64748B">
          Channel 02
        </text>
        <text x="221" y="134" fontFamily="Inter, Arial, sans-serif" fontSize="12" fontWeight="700" fill="#D91C8B">
          {content.k2}
        </text>

        <rect x="342" y="92" width="124" height="58" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="354" y="114" fontFamily="Inter, Arial, sans-serif" fontSize="10.5" fill="#64748B">
          Channel 03
        </text>
        <text x="354" y="134" fontFamily="Inter, Arial, sans-serif" fontSize="12" fontWeight="700" fill="#10B981">
          {content.k3}
        </text>

        <rect x="76" y="164" width="390" height="56" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
        <polyline
          points="94,204 150,192 206,196 262,182 318,186 374,174 446,178"
          fill="none"
          stroke="#D91C8B"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="446" cy="178" r="4" fill="#D91C8B" />
      </svg>
    </div>
  );
}

export function CaseStudyChallengeSolution({
  caseStudy,
}: CaseStudyChallengeSolutionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { challengeSolution, companyName } = caseStudy;

  return (
    <section
      ref={sectionRef}
      aria-label={`${companyName} Problem and Solution`}
      data-section-slot="case-study-problem-solution"
      className="problem-solution-section"
    >
      <Container size="xl">
        <div className={`ps-heading-wrapper ${isVisible ? 'is-visible' : ''}`}>
          <h2 className="ps-heading-title">
            {challengeSolution.headingLines ? (
              <>
                <span className="ps-heading-line">
                  {challengeSolution.headingLines[0]}
                </span>
                <span className="ps-heading-line">
                  {challengeSolution.headingLines[1]}
                </span>
              </>
            ) : (
              <span className="ps-heading-line">
                {challengeSolution.heading}
              </span>
            )}
          </h2>
        </div>

        <div className="ps-comparison-grid">
          <ComparisonCard
            variant="problem"
            badgeLabel={challengeSolution.problemTitle}
            isVisible={isVisible}
            delayMs={120}
            description={challengeSolution.problemDescription}
            customPreview={
              <CustomerProblemPreview variantKey={challengeSolution.variantKey} />
            }
          />

          <ComparisonCard
            variant="solution"
            badgeLabel={challengeSolution.solutionTitle}
            isVisible={isVisible}
            delayMs={240}
            description={challengeSolution.solutionDescription}
            customPreview={
              <CustomerSolutionPreview variantKey={challengeSolution.variantKey} />
            }
          />
        </div>
      </Container>
    </section>
  );
}
