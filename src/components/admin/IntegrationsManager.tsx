'use client';

import React, { useState } from 'react';
import type { IntegrationDetailConfig } from '@/data/integrations';
import { ExternalLink, X } from 'lucide-react';

interface IntegrationsManagerProps {
  initialIntegrations: IntegrationDetailConfig[];
}

export function IntegrationsManager({
  initialIntegrations,
}: IntegrationsManagerProps) {
  const [items, setItems] = useState<IntegrationDetailConfig[]>(initialIntegrations);
  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialIntegrations[0]?.slug || ''
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const current = items.find((i) => i.slug === selectedSlug) || items[0];

  const [form, setForm] = useState(() => ({
    shortDescription: current?.shortDescription || '',
    heroHeading: current?.hero.heading || '',
    heroDescription: current?.hero.description || '',
    videoUrl: current?.setupVideo.videoUrl || '',
    videoDuration: current?.setupVideo.durationLabel || '',
    seoTitle: current?.seo.title || '',
    seoDescription: current?.seo.description || '',
    requirementsText: (current?.businessApps.requirements || []).join('\n'),
    accessibilityText: (current?.businessApps.accessibility || []).join('\n'),
    useCasesText: (current?.businessApps.useCases || []).join('\n'),
  }));

  function selectIntegration(item: IntegrationDetailConfig) {
    setSelectedSlug(item.slug);
    setFeedback('');
    setForm({
      shortDescription: item.shortDescription,
      heroHeading: item.hero.heading,
      heroDescription: item.hero.description,
      videoUrl: item.setupVideo.videoUrl || '',
      videoDuration: item.setupVideo.durationLabel || '',
      seoTitle: item.seo.title,
      seoDescription: item.seo.description,
      requirementsText: item.businessApps.requirements.join('\n'),
      accessibilityText: item.businessApps.accessibility.join('\n'),
      useCasesText: item.businessApps.useCases.join('\n'),
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!current) return;
    setSaving(true);
    setFeedback('');

    try {
      const res = await fetch('/api/admin/integrations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: current.slug,
          shortDescription: form.shortDescription,
          heroHeading: form.heroHeading,
          heroDescription: form.heroDescription,
          videoUrl: form.videoUrl,
          videoDuration: form.videoDuration,
          seoTitle: form.seoTitle,
          seoDescription: form.seoDescription,
          requirements: form.requirementsText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          accessibility: form.accessibilityText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          useCases: form.useCasesText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data?.message || 'Failed to save integration.');
        return;
      }

      const updated = data.integration as IntegrationDetailConfig;
      setItems((prev) =>
        prev.map((item) => (item.slug === updated.slug ? updated : item))
      );
      setFeedback(`Saved "${updated.name}" and revalidated /integrations/${updated.slug}.`);
    } finally {
      setSaving(false);
    }
  }

  if (!current) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Integration Selector List */}
      <div className="lg:col-span-4 bg-white border border-[#E3E3E8] rounded-xl p-3 h-fit space-y-1">
        {items.map((item) => (
          <button
            key={item.slug}
            type="button"
            onClick={() => selectIntegration(item)}
            className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between transition-colors ${
              item.slug === current.slug
                ? 'bg-[#FDF2F8] text-[#D91C8A]'
                : 'text-[#4A4A55] hover:bg-[#F4F4F5]'
            }`}
          >
            <span>{item.name}</span>
            <span className="text-xs opacity-70">{item.category}</span>
          </button>
        ))}
      </div>

      {/* Editor Form */}
      <div className="lg:col-span-8 bg-white border border-[#E3E3E8] rounded-xl p-6">
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#E3E3E8]">
          <div>
            <h2 className="text-lg font-bold text-[#171717]">{current.name}</h2>
            <p className="text-xs text-[#666673]">/integrations/{current.slug}</p>
          </div>
          <a
            href={`/integrations/${current.slug}`}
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
            <textarea
              rows={2}
              value={form.heroDescription}
              onChange={(e) =>
                setForm({ ...form, heroDescription: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
              Short Description
            </label>
            <textarea
              rows={2}
              value={form.shortDescription}
              onChange={(e) =>
                setForm({ ...form, shortDescription: e.target.value })
              }
              className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Tutorial Video URL
              </label>
              <input
                type="text"
                value={form.videoUrl}
                onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
                placeholder="/videos/... or https://..."
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Video Duration
              </label>
              <input
                type="text"
                value={form.videoDuration}
                onChange={(e) =>
                  setForm({ ...form, videoDuration: e.target.value })
                }
                placeholder="1:45"
                className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Requirements (1 per line)
              </label>
              <textarea
                rows={4}
                value={form.requirementsText}
                onChange={(e) =>
                  setForm({ ...form, requirementsText: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Accessibility (1 per line)
              </label>
              <textarea
                rows={4}
                value={form.accessibilityText}
                onChange={(e) =>
                  setForm({ ...form, accessibilityText: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-[#E3E3E8] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Use Cases (1 per line)
              </label>
              <textarea
                rows={4}
                value={form.useCasesText}
                onChange={(e) =>
                  setForm({ ...form, useCasesText: e.target.value })
                }
                className="w-full px-3 py-2 text-xs border border-[#E3E3E8] rounded-lg"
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
              {saving ? 'Saving...' : 'Save Integration'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
