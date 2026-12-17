import React, { useId } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import type { CaseStudyConfig, CaseStudySlug } from '@/data/case-studies';
import './case-study-overview.css';

export interface CaseStudyResultsProps {
  caseStudy: CaseStudyConfig;
}

function CustomerResultsSvg({
  variantKey,
  alt,
}: {
  variantKey: CaseStudySlug;
  alt: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `cs-res-${uid}`;

  const isShelter = variantKey === 'dumbfriendsleague';
  const badgeTitle = isShelter ? 'Real-Time Kennel Sync' : 'Department Synced';
  const badgeSub = isShelter
    ? 'Live adoption & room status across shelters.'
    : 'HubSpot & Canva feeds updated remotely.';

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
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E41E8A" />
          <stop offset="100%" stopColor="#FF8A3D" />
        </linearGradient>
      </defs>
      <rect width="730" height="510" rx="20" fill="#F8F9FC" />

      {/* Main Analytics Window */}
      <rect x="76" y="116" width="380" height="240" rx="14" fill="#FFFFFF" stroke="#ECEEF2" />
      <rect x="76" y="116" width="380" height="34" rx="14" fill={`url(#${gradId})`} />
      <circle cx="102" cy="133" r="5" fill="#FFFFFF" />
      <circle cx="122" cy="133" r="5" fill="#FFFFFF" />
      <circle cx="142" cy="133" r="5" fill="#FFFFFF" />

      <rect x="96" y="170" width="204" height="162" rx="10" fill="#FDF2F8" />
      <rect x="116" y="276" width="26" height="36" rx="4" fill="#F9A8D4" />
      <rect x="150" y="256" width="26" height="56" rx="4" fill="#F472B6" />
      <rect x="184" y="236" width="26" height="76" rx="4" fill="#EC4899" />
      <rect x="218" y="216" width="26" height="96" rx="4" fill="#F97316" />
      <rect x="252" y="196" width="26" height="116" rx="4" fill="#FB923C" />
      <polyline
        points="126,258 176,236 226,210 272,182"
        fill="none"
        stroke="#E41E8A"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <rect x="314" y="170" width="124" height="162" rx="10" fill="#FDF2F8" />
      <circle cx="376" cy="214" r="22" fill="#FCE7F3" />
      <rect x="366" y="206" width="5" height="16" rx="2" fill="#E41E8A" />
      <rect x="374" y="200" width="5" height="22" rx="2" fill="#E41E8A" />
      <rect x="382" y="210" width="5" height="12" rx="2" fill="#E41E8A" />
      <rect x="334" y="258" width="84" height="10" rx="5" fill="#F9A8D4" />
      <rect x="334" y="278" width="66" height="10" rx="5" fill="#FBCFE8" />
      <rect x="334" y="298" width="74" height="10" rx="5" fill="#FBCFE8" />

      {/* Top Floating Team Card */}
      <rect x="394" y="138" width="236" height="78" rx="14" fill="#FFFFFF" stroke="#ECEEF2" />
      <circle cx="436" cy="177" r="18" fill={`url(#${gradId})`} />
      <rect x="468" y="164" width="126" height="12" rx="6" fill="#FBCFE8" />
      <rect x="468" y="184" width="94" height="10" rx="5" fill="#FCE7F3" />

      {/* Bottom Floating Highlight Card */}
      <rect x="394" y="236" width="268" height="148" rx="16" fill="#FFFFFF" stroke="#ECEEF2" />
      <circle cx="446" cy="310" r="28" fill="#FCE7F3" />
      <path
        d="M446 293 L451 304 L463 306 L454 314 L456 326 L446 320 L436 326 L438 314 L429 306 L441 304 Z"
        fill={`url(#${gradId})`}
      />
      <text x="488" y="298" fontFamily="Inter, Arial, sans-serif" fontSize="18" fontWeight="700" fill="#171B2A">
        {badgeTitle}
      </text>
      <text x="488" y="324" fontFamily="Inter, Arial, sans-serif" fontSize="13" fill="#5C5C66">
        {badgeSub}
      </text>
    </svg>
  );
}

export function CaseStudyResults({ caseStudy }: CaseStudyResultsProps) {
  const { results, companyName, slug } = caseStudy;
  const description = results.description ?? results.paragraphs[0] ?? '';
  const concludingStatement =
    results.concludingStatement ?? results.closingHeading;

  return (
    <section
      aria-label={`${companyName} Results`}
      data-section-slot="case-study-results"
      className="cs-overview-section"
    >
      <Container size="xl">
        <div className="cs-overview-inner">
          <header className="cs-overview-header">
            <h2 className="cs-overview-heading">{results.heading}</h2>
          </header>

          <div className="cs-overview-grid">
            <div className="cs-overview-content">
              <p className="cs-overview-description">{description}</p>

              {concludingStatement && (
                <p className="cs-overview-meta">{concludingStatement}</p>
              )}

              <hr className="cs-overview-underline" aria-hidden="true" />
            </div>

            <div className="cs-overview-media">
              {results.localImage ? (
                <Image
                  src={results.localImage}
                  alt={results.illustrationAlt ?? `${companyName} results illustration`}
                  sizes="(max-width: 767px) 94vw, (max-width: 1024px) 52vw, 660px"
                  className="cs-overview-img"
                />
              ) : (
                <CustomerResultsSvg
                  variantKey={results.variantKey ?? slug}
                  alt={results.illustrationAlt ?? `${companyName} results illustration`}
                />
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
