'use client';

import React, { useState } from 'react';
import type { CaseStudyConfig } from '@/data/case-studies';
import { ExternalLink, X } from 'lucide-react';

interface CaseStudiesManagerProps {
  initialCaseStudies: CaseStudyConfig[];
}

export function CaseStudiesManager({
  initialCaseStudies,
}: CaseStudiesManagerProps) {
  const [items, setItems] = useState<CaseStudyConfig[]>(initialCaseStudies);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialCaseStudies[0]?.slug || ''
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const current = items.find((i) => i.slug === selectedSlug) || items[0];

  const [form, setForm] = useState(() => ({
    heroHeading: current?.hero.title || '',
    heroDescription: current?.hero.subtitle || '',
    industry: current?.industry || '',
    companySize: current?.companySize || '',
    overviewParagraph: current?.overview.summary || '',
    challengeDescription: current?.challengeSolution.problemDescription || '',
    solutionDescription: current?.challengeSolution.solutionDescription || '',
    resultsDescription: current?.results.description || '',
    resultsConcludingStatement: current?.results.concludingStatement || '',
    seoTitle: current?.seo.title || '',
    seoDescription: current?.seo.description || '',
  }));

  function selectItem(item: CaseStudyConfig) {
    setSelectedSlug(item.slug);
    setFeedback('');
    setForm({
      heroHeading: item.hero.title,
      heroDescription: item.hero.subtitle,
      industry: item.industry,
      companySize: item.companySize,
      overviewParagraph: item.overview.summary,
      challengeDescription: item.challengeSolution.problemDescription,
      solutionDescription: item.challengeSolution.solutionDescription,
      resultsDescription: item.results.description || '',
      resultsConcludingStatement: item.results.concludingStatement || '',
      seoTitle: item.seo.title,
      seoDescription: item.seo.description,
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!current) return;
    setSaving(true);
    setFeedback('');

    try {
      const res = await fetch('/api/admin/case-studies', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: current.slug,
          ...form,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data?.message || 'Failed to save case study.');
        return;
      }

      const updated = data.caseStudy as CaseStudyConfig;
      setItems((prev) =>
        prev.map((item) => (item.slug === updated.slug ? updated : item))
      );
      setFeedback(`Saved "${updated.companyName}" and revalidated /case-studies/${updated.slug}.`);
    } finally {
      setSaving(false);
    }
  }

  if (!current) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-4 bg-white border border-[#E3E3E8] rounded-xl p-3 h-fit space-y-1">
        {items.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => selectItem(item)}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
              item.slug === current.slug
                ? 'bg-[#FDF2F8] text-[#D91C8A]'
                : 'text-[#4A4A55] hover:bg-[#F4F4F5]'
            }`}
          >
            <span>{item.companyName}</span>
            <span className="text-xs opacity-70">{item.industry}</span>
          </button>
        ))}
      </div>

      <div className="lg:col-span-8 bg-white border border-[#E3E3E8] rounded-xl p-6">
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E3E3E8]">
          <div>
            <h2 className="text-lg font-bold text-[#171717]">
              {current.companyName}
            </h2>
            <p className="text-xs text-[#666673]">/case-studies/{current.slug}</p>
          </div>
          <a
            href={`/case-studies/${current.slug}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D91C8A] hover:underline"
          >
            Preview Page <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {feedback && (
          <div className="mb-4 px-4 py-2.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#065F46] flex items-center justify-between">
            <span>{feedback}</span>
            <button type="button" onClick={() => setFeedback('')}>
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Hero Heading
              </label>
              <input
                type="text"
                value={form.heroHeading}
                onChange={(e) => setForm({ ...form, heroHeading: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Hero Description
              </label>
              <input
                type="text"
                value={form.heroDescription}
                onChange={(e) =>
                  setForm({ ...form, heroDescription: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Industry
              </label>
              <input
                type="text"
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Company Size
              </label>
              <input
                type="text"
                value={form.companySize}
                onChange={(e) => setForm({ ...form, companySize: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
              About Customer Paragraph
            </label>
            <textarea
              rows={3}
              value={form.overviewParagraph}
              onChange={(e) =>
                setForm({ ...form, overviewParagraph: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Problem Description
              </label>
              <textarea
                rows={3}
                value={form.challengeDescription}
                onChange={(e) =>
                  setForm({ ...form, challengeDescription: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Solution Description
              </label>
              <textarea
                rows={3}
                value={form.solutionDescription}
                onChange={(e) =>
                  setForm({ ...form, solutionDescription: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Results Description
              </label>
              <textarea
                rows={3}
                value={form.resultsDescription}
                onChange={(e) =>
                  setForm({ ...form, resultsDescription: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Results Concluding Statement
              </label>
              <input
                type="text"
                value={form.resultsConcludingStatement}
                onChange={(e) =>
                  setForm({ ...form, resultsConcludingStatement: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E3E3E8]">
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                SEO Title
              </label>
              <input
                type="text"
                value={form.seoTitle}
                onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                SEO Description
              </label>
              <input
                type="text"
                value={form.seoDescription}
                onChange={(e) =>
                  setForm({ ...form, seoDescription: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-sm font-semibold disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Case Study'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
