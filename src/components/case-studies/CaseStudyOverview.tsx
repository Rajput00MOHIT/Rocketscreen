import React, { useId } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import type { CaseStudyConfig } from '@/data/case-studies';
import './case-study-overview.css';

export interface CaseStudyOverviewProps {
  caseStudy: CaseStudyConfig;
}

function CustomerOverviewSvg({
  variant,
  alt,
}: {
  variant: 'animal-shelter' | 'workforce';
  alt: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `cs-ov-${uid}`;

  const isShelter = variant === 'animal-shelter';
  const title = isShelter ? 'Shelter Adoption & Kennels' : 'Workforce & Department Hub';
  const pill1 = isShelter ? '21,000+ Pets' : '400+ Staff';
  const pill2 = isShelter ? 'SQL Server Sync' : 'HubSpot + Canva';
  const cardTitle = isShelter ? 'Live Kennel & Adoption Feed' : 'Department Screen Channels';
  const cardSub = isShelter
    ? 'Real-time kennel status, PPE alerts, and adoption highlights'
    : 'Sales metrics, marketing visuals, and company-wide news';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 730 510"
      fill="none"
      role="img"
      aria-label={alt}
      className="cs-overview-card-svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E41E8A" />
          <stop offset="100%" stopColor="#FF8A3D" />
        </linearGradient>
      </defs>
      <rect width="730" height="510" rx="20" fill="#F8F9FC" />
      <circle cx="365" cy="255" r="165" fill="#FCE8F2" fillOpacity="0.6" />

      {/* Center Display */}
      <rect x="175" y="136" width="380" height="236" rx="14" fill="#171B2A" />
      <rect x="187" y="148" width="356" height="202" rx="8" fill="#FFFFFF" />
      <rect x="336" y="372" width="58" height="18" fill="#171B2A" />
      <rect x="304" y="388" width="122" height="8" rx="4" fill="#171B2A" />

      <path d="M187 308 Q 340 272 543 324 L 543 350 L 187 350 Z" fill={`url(#${gradId})`} />
      <text x="365" y="198" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="20" fontWeight="700" fill="#171B2A">
        {title}
      </text>
      <text x="365" y="230" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="14" fontWeight="600" fill="#E41E8A">
        {cardTitle}
      </text>
      <text x="365" y="256" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="12.5" fill="#5C5C66">
        {cardSub}
      </text>

      {/* Top Badges */}
      <rect x="128" y="66" width="146" height="38" rx="19" fill={`url(#${gradId})`} />
      <text x="201" y="90" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#FFFFFF">
        {pill1}
      </text>
      <rect x="456" y="66" width="154" height="38" rx="19" fill="#171B2A" />
      <text x="533" y="90" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="13" fontWeight="700" fill="#FFFFFF">
        {pill2}
      </text>

      {/* Supporting Tablet & Mobile Cards */}
      <rect x="76" y="264" width="174" height="122" rx="12" fill="#FFFFFF" stroke="#E5E7EB" />
      <rect x="92" y="284" width="142" height="14" rx="7" fill="#FCE8F2" />
      <rect x="92" y="312" width="110" height="10" rx="5" fill="#E2E8F0" />
      <rect x="92" y="332" width="128" height="10" rx="5" fill="#E2E8F0" />
      <rect x="92" y="352" width="84" height="10" rx="5" fill={`url(#${gradId})`} />

      <rect x="492" y="252" width="156" height="144" rx="12" fill="#FFFFFF" stroke="#E5E7EB" />
      <circle cx="570" cy="296" r="22" fill="#FCE8F2" />
      <circle cx="570" cy="296" r="10" fill="#E41E8A" />
      <rect x="516" y="334" width="108" height="10" rx="5" fill="#CBD5E1" />
      <rect x="528" y="354" width="84" height="10" rx="5" fill="#E2E8F0" />
    </svg>
  );
}

export function CaseStudyOverview({ caseStudy }: CaseStudyOverviewProps) {
  const { overview, industry, companySize, companyName } = caseStudy;

  return (
    <section
      aria-label={`About ${companyName}`}
      data-section-slot="case-study-overview"
      className="cs-overview-section"
    >
      <Container size="xl">
        <div className="cs-overview-inner">
          <header className="cs-overview-header">
            <h2 className="cs-overview-heading">{overview.heading}</h2>
          </header>

          <div className="cs-overview-grid">
            <div className="cs-overview-content">
              <p className="cs-overview-description">{overview.summary}</p>

              <div className="cs-overview-meta">
                <span>Industry: {industry}</span>
                <span className="cs-overview-meta-divider" aria-hidden="true" />
                <span>Size: {companySize}</span>
              </div>

              <hr className="cs-overview-underline" aria-hidden="true" />
            </div>

            <div className="cs-overview-media">
              {overview.localImage ? (
                <Image
                  src={overview.localImage}
                  alt={overview.image?.alt ?? `About ${companyName} illustration`}
                  sizes="(max-width: 767px) 94vw, (max-width: 1024px) 52vw, 660px"
                  className="cs-overview-img"
                />
              ) : (
                <CustomerOverviewSvg
                  variant={
                    overview.illustrationVariant === 'animal-shelter'
                      ? 'animal-shelter'
                      : 'workforce'
                  }
                  alt={overview.image?.alt ?? `About ${companyName} illustration`}
                />
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
