import React from 'react';
import { Container } from '@/components/ui';
import type { CaseStudyConfig } from '@/data/case-studies';

export function CaseStudySolution({ caseStudy }: { caseStudy: CaseStudyConfig }) {
  return (
    <section
      aria-label={`${caseStudy.companyName} Solution`}
      data-section-slot="case-study-solution"
      className="py-12 bg-white"
    >
      <Container size="xl">
        <div className="border border-dashed border-neutral-200 rounded-xl p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            Section Slot 04 — Solution ({caseStudy.integrationsUsed.join(', ')})
          </p>
          <h2 className="text-2xl font-bold text-neutral-900 mb-3">
            {caseStudy.solution.heading}
          </h2>
          <div className="space-y-3 text-sm text-neutral-600 max-w-3xl">
            {caseStudy.solution.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          {caseStudy.solution.quote && (
            <blockquote className="mt-4 pl-4 border-l-2 border-neutral-300 text-sm italic text-neutral-700 max-w-3xl">
              “{caseStudy.solution.quote.quote}” — {caseStudy.solution.quote.author},{' '}
              {caseStudy.solution.quote.role}
            </blockquote>
          )}
        </div>
      </Container>
    </section>
  );
}
