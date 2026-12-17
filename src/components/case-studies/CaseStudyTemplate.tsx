import React from 'react';
import type { CaseStudyConfig } from '@/data/case-studies';
import { FreeTrialBanner } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { CaseStudyHero } from './CaseStudyHero';
import { CaseStudyOverview } from './CaseStudyOverview';
import { CaseStudyChallengeSolution } from './CaseStudyChallengeSolution';
import { CaseStudyResults } from './CaseStudyResults';

export interface CaseStudyTemplateProps {
  caseStudy: CaseStudyConfig;
}

/**
 * Shared Case Study Template
 *
 * Renders CheckedUp, Dumb Friends League, and TCWGlobal from a single
 * reusable section architecture driven by centralized customer data.
 */
export function CaseStudyTemplate({ caseStudy }: CaseStudyTemplateProps) {
  return (
    <div className="flex-1 flex flex-col justify-between bg-white">
      <main
        className="flex-1 flex flex-col"
        id="main-content"
        data-case-study-slug={caseStudy.slug}
      >
        <CaseStudyHero caseStudy={caseStudy} />
        <CaseStudyOverview caseStudy={caseStudy} />
        <CaseStudyChallengeSolution caseStudy={caseStudy} />
        <CaseStudyResults caseStudy={caseStudy} />
        <FreeTrialBanner />
        <Footer />
      </main>
      <FixedBottomCTA />
    </div>
  );
}
