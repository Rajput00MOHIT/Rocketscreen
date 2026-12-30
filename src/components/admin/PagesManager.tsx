'use client';

import React, { useState } from 'react';
import type { CmsPageEntry, CmsPageSection } from '@/lib/cms/types';
import { AssetPickerModal } from './AssetPickerModal';
import { ExternalLink, Image as ImageIcon, Layers, X } from 'lucide-react';

interface PagesManagerProps {
  initialPages: CmsPageEntry[];
}

export function PagesManager({ initialPages }: PagesManagerProps) {
  const [pages, setPages] = useState<CmsPageEntry[]>(initialPages);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialPages[0]?.slug || ''
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [assetTargetSectionId, setAssetTargetSectionId] = useState<string | null>(
    null
  );

  const currentPage =
    pages.find((p) => p.slug === selectedSlug) || pages[0];

  function updateSection(sectionId: string, patch: Partial<CmsPageSection>) {
    if (!currentPage) return;
    setPages((prev) =>
      prev.map((page) =>
        page.slug !== currentPage.slug
          ? page
          : {
              ...page,
              sections: page.sections.map((sec) =>
                sec.id === sectionId ? { ...sec, ...patch } : sec
              ),
            }
      )
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!currentPage) return;
    setSaving(true);
    setFeedback('');

    try {
      const res = await fetch('/api/admin/pages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: currentPage.slug,
          sections: currentPage.sections,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data?.message || 'Failed to save page content.');
        return;
      }
      setFeedback(`Saved "${currentPage.title}" sections.`);
    } finally {
      setSaving(false);
    }
  }

  if (!currentPage) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Hierarchy: Pages -> Sections */}
      <div className="lg:col-span-4 bg-white border border-[#E3E3E8] rounded-xl p-3 h-fit space-y-1">
        <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8E8E93]">
          Website Pages
        </p>
        {pages.map((page) => {
          const isSelected = page.slug === currentPage.slug;
          return (
            <div key={page.slug}>
              <button
                type="button"
                onClick={() => {
                  setSelectedSlug(page.slug);
                  setFeedback('');
                }}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
                  isSelected
                    ? 'bg-[#FDF2F8] text-[#D91C8A]'
                    : 'text-[#4A4A55] hover:bg-[#F4F4F5]'
                }`}
              >
                <span>{page.title}</span>
                <span className="text-xs opacity-70">{page.route}</span>
              </button>
              {isSelected && (
                <div className="ml-4 mt-1 mb-2 pl-3 border-l border-[#E3E3E8] space-y-1">
                  {page.sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#section-${sec.id}`}
                      className="block py-1 text-xs text-[#666673] hover:text-[#D91C8A] truncate"
                    >
                      {sec.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Right Editor: Sections of Selected Page */}
      <form
        onSubmit={handleSave}
        className="lg:col-span-8 space-y-5"
      >
        <div className="bg-white border border-[#E3E3E8] rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#171717]">
              {currentPage.title}
            </h2>
            <p className="text-xs text-[#666673]">
              Route: {currentPage.route} · {currentPage.sections.length} editable sections
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={currentPage.route}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D91C8A] hover:underline"
            >
              Open Page <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-sm font-semibold disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Page'}
            </button>
          </div>
        </div>

        {feedback && (
          <div className="px-4 py-2.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#065F46] flex items-center justify-between">
            <span>{feedback}</span>
            <button type="button" onClick={() => setFeedback('')}>
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {currentPage.sections.map((section) => (
          <div
            key={section.id}
            id={`section-${section.id}`}
            className="bg-white border border-[#E3E3E8] rounded-xl p-5 space-y-4"
          >
            <div className="flex items-center gap-2 pb-3 border-b border-[#E3E3E8]">
              <Layers className="w-4 h-4 text-[#D91C8A]" />
              <h3 className="text-sm font-bold text-[#171717]">
                {section.name}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  Heading
                </label>
                <input
                  type="text"
                  value={section.heading}
                  onChange={(e) =>
                    updateSection(section.id, { heading: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  Badge / Subheading
                </label>
                <input
                  type="text"
                  value={section.subheading || ''}
                  onChange={(e) =>
                    updateSection(section.id, { subheading: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={section.description}
                onChange={(e) =>
                  updateSection(section.id, { description: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  Button Label
                </label>
                <input
                  type="text"
                  value={section.ctaLabel || ''}
                  onChange={(e) =>
                    updateSection(section.id, { ctaLabel: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  Button Link
                </label>
                <input
                  type="text"
                  value={section.ctaHref || ''}
                  onChange={(e) =>
                    updateSection(section.id, { ctaHref: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Section Image / Video Asset
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={section.assetUrl || ''}
                  onChange={(e) =>
                    updateSection(section.id, { assetUrl: e.target.value })
                  }
                  placeholder="/uploads/cms/... or /videos/..."
                  className="flex-1 px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => setAssetTargetSectionId(section.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E3E3E8] hover:border-[#D91C8A] text-xs font-semibold text-[#171717]"
                >
                  <ImageIcon className="w-4 h-4 text-[#D91C8A]" />
                  Choose Asset
                </button>
              </div>
            </div>
          </div>
        ))}
      </form>

      <AssetPickerModal
        isOpen={Boolean(assetTargetSectionId)}
        onClose={() => setAssetTargetSectionId(null)}
        onSelect={(url) => {
          if (assetTargetSectionId) {
            updateSection(assetTargetSectionId, { assetUrl: url });
          }
        }}
      />
    </div>
  );
}
