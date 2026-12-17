'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui';
import type { CaseStudyConfig } from '@/data/case-studies';
import './case-study-hero.css';

export interface CaseStudyHeroProps {
  caseStudy: CaseStudyConfig;
}

function CustomerTvDashboardSvg({
  variant,
  companyName,
}: {
  variant: 'adoption' | 'department-comms';
  companyName: string;
}) {
  const uid = useId().replace(/:/g, '');
  const gradId = `cs-grad-${uid}`;

  if (variant === 'adoption') {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 680"
        fill="none"
        role="img"
        aria-label={`${companyName} adoption and kennel SQL Server dashboard on TV`}
        className="cs-hero-tv-svg"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="55%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>
        <rect x="20" y="16" width="1160" height="648" rx="14" fill="#0B0B0F" />
        <rect x="34" y="30" width="1132" height="620" rx="6" fill={`url(#${gradId})`} />

        {/* Left Metrics Column */}
        <rect x="74" y="72" width="180" height="36" rx="18" fill="rgba(255,255,255,0.16)" />
        <text x="164" y="95" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#FFFFFF">
          SQL Server Live Sync
        </text>
        <text x="74" y="156" fontFamily="Inter, Arial, sans-serif" fontSize="28" fontWeight="600" fill="#E2E8F0">
          Shelter Adoption Board
        </text>
        <text x="74" y="240" fontFamily="Inter, Arial, sans-serif" fontSize="72" fontWeight="800" fill="#FFFFFF">
          21,000+
        </text>
        <text x="74" y="278" fontFamily="Inter, Arial, sans-serif" fontSize="20" fill="#99F6E4">
          Pets &amp; horses cared for annually
        </text>
        <polyline
          points="74,410 154,386 234,394 314,344 394,352 474,308"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="474" cy="308" r="8" fill="#FFFFFF" />

        <text x="74" y="530" fontFamily="Inter, Arial, sans-serif" fontSize="34" fontWeight="700" fill="#FFFFFF">
          Open Kennels
        </text>
        <text x="74" y="562" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#CBD5E1">
          Live Room Status
        </text>
        <text x="290" y="530" fontFamily="Inter, Arial, sans-serif" fontSize="34" fontWeight="700" fill="#FFFFFF">
          PPE Alerts
        </text>
        <text x="290" y="562" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#CBD5E1">
          Protocol Synced
        </text>

        {/* Right Card */}
        <rect x="548" y="84" width="570" height="520" rx="22" fill="#FFFFFF" />
        <text x="592" y="144" fontFamily="Inter, Arial, sans-serif" fontSize="32" fontWeight="700" fill="#17171C">
          Adoption Updates
        </text>
        <rect x="592" y="182" width="482" height="106" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
        <circle cx="642" cy="235" r="26" fill="#0D9488" />
        <text x="688" y="228" fontFamily="Inter, Arial, sans-serif" fontSize="22" fontWeight="700" fill="#17171C">
          Lobby Adoption Feed
        </text>
        <text x="688" y="258" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#64748B">
          Available pets &amp; longer-stay highlights
        </text>

        <rect x="592" y="308" width="482" height="106" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
        <circle cx="642" cy="361" r="26" fill="#2563EB" />
        <text x="688" y="354" fontFamily="Inter, Arial, sans-serif" fontSize="22" fontWeight="700" fill="#17171C">
          Kennel Care Board
        </text>
        <text x="688" y="384" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#64748B">
          Updated in real time from SQL Server
        </text>

        <rect x="592" y="434" width="482" height="106" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
        <circle cx="642" cy="487" r="26" fill="#E11D8B" />
        <text x="688" y="480" fontFamily="Inter, Arial, sans-serif" fontSize="22" fontWeight="700" fill="#17171C">
          Adopted Today
        </text>
        <text x="688" y="510" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#64748B">
          Instant screen refresh across shelters
        </text>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 680"
      fill="none"
      role="img"
      aria-label={`${companyName} department HubSpot and Canva dashboard on TV`}
      className="cs-hero-tv-svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="55%" stopColor="#7C2D92" />
          <stop offset="100%" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <rect x="20" y="16" width="1160" height="648" rx="14" fill="#0B0B0F" />
      <rect x="34" y="30" width="1132" height="620" rx="6" fill={`url(#${gradId})`} />

      {/* Left Column */}
      <rect x="74" y="72" width="196" height="36" rx="18" fill="rgba(255,255,255,0.16)" />
      <text x="172" y="95" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontSize="15" fontWeight="600" fill="#FFFFFF">
        HubSpot + Canva
      </text>
      <text x="74" y="156" fontFamily="Inter, Arial, sans-serif" fontSize="28" fontWeight="600" fill="#F3E8FF">
        Department Channels
      </text>
      <text x="74" y="240" fontFamily="Inter, Arial, sans-serif" fontSize="70" fontWeight="800" fill="#FFFFFF">
        400+ Staff
      </text>
      <text x="74" y="278" fontFamily="Inter, Arial, sans-serif" fontSize="20" fill="#FDE68A">
        Connected across global teams
      </text>

      <rect x="74" y="330" width="410" height="120" rx="14" fill="rgba(255,255,255,0.12)" />
      <text x="98" y="370" fontFamily="Inter, Arial, sans-serif" fontSize="18" fontWeight="700" fill="#FFFFFF">
        Shared Folder Sync
      </text>
      <text x="98" y="402" fontFamily="Inter, Arial, sans-serif" fontSize="16" fill="#E9D5FF">
        Sales, Marketing &amp; Ops manage their own folders
      </text>

      <text x="74" y="530" fontFamily="Inter, Arial, sans-serif" fontSize="34" fontWeight="700" fill="#FFFFFF">
        Sales TV
      </text>
      <text x="74" y="562" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#E9D5FF">
        HubSpot Metrics
      </text>
      <text x="276" y="530" fontFamily="Inter, Arial, sans-serif" fontSize="34" fontWeight="700" fill="#FFFFFF">
        Marketing TV
      </text>
      <text x="276" y="562" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#E9D5FF">
        Canva Visuals
      </text>

      {/* Right Card */}
      <rect x="548" y="84" width="570" height="520" rx="22" fill="#FFFFFF" />
      <text x="592" y="144" fontFamily="Inter, Arial, sans-serif" fontSize="32" fontWeight="700" fill="#17171C">
        Company Updates
      </text>
      <rect x="592" y="182" width="482" height="106" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
      <circle cx="642" cy="235" r="26" fill="#F97316" />
      <text x="688" y="228" fontFamily="Inter, Arial, sans-serif" fontSize="22" fontWeight="700" fill="#17171C">
        Sales Room HubSpot Feed
      </text>
      <text x="688" y="258" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#64748B">
        Live pipeline &amp; weekly targets
      </text>

      <rect x="592" y="308" width="482" height="106" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
      <circle cx="642" cy="361" r="26" fill="#7C3AED" />
      <text x="688" y="354" fontFamily="Inter, Arial, sans-serif" fontSize="22" fontWeight="700" fill="#17171C">
        Marketing Canva Playlists
      </text>
      <text x="688" y="384" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#64748B">
        Branded announcements &amp; team news
      </text>

      <rect x="592" y="434" width="482" height="106" rx="14" fill="#F8FAFC" stroke="#E2E8F0" />
      <circle cx="642" cy="487" r="26" fill="#E11D8B" />
      <text x="688" y="480" fontFamily="Inter, Arial, sans-serif" fontSize="22" fontWeight="700" fill="#17171C">
        All-Hands Screen Broadcast
      </text>
      <text x="688" y="510" fontFamily="Inter, Arial, sans-serif" fontSize="17" fill="#64748B">
        Personalized per office &amp; department
      </text>
    </svg>
  );
}

export function CaseStudyHero({ caseStudy }: CaseStudyHeroProps) {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { hero, companyName } = caseStudy;

  return (
    <section
      ref={heroRef}
      aria-label={`${companyName} Case Study Hero`}
      data-section-slot="case-study-hero"
      className="cs-hero-section"
    >
      <div className="cs-hero-bg-glow" aria-hidden="true" />

      <Container size="xl">
        <div className="cs-hero-content">
          <div className={`cs-hero-badge ${isVisible ? 'is-visible' : ''}`}>
            <span>{hero.badge}</span>
          </div>

          <h1 className={`cs-hero-heading ${isVisible ? 'is-visible' : ''}`}>
            {hero.titleLines ? (
              <>
                <span className="cs-hero-heading-line">
                  {hero.titleLines[0]}
                </span>
                <span className="cs-hero-heading-line">
                  {hero.titleLines[1]}
                </span>
              </>
            ) : (
              hero.title
            )}
          </h1>

          <p className={`cs-hero-description ${isVisible ? 'is-visible' : ''}`}>
            {hero.subtitle}
          </p>

          <div className={`cs-hero-tv-wrap ${isVisible ? 'is-visible' : ''}`}>
            {hero.localImage ? (
              <Image
                src={hero.localImage}
                alt={hero.image?.alt ?? `${companyName} dashboard on TV`}
                priority
                sizes="(max-width: 640px) 94vw, (max-width: 1024px) 90vw, 840px"
                className="cs-hero-tv-img"
              />
            ) : (
              <CustomerTvDashboardSvg
                variant={
                  hero.dashboardVariant === 'adoption'
                    ? 'adoption'
                    : 'department-comms'
                }
                companyName={companyName}
              />
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
