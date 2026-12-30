'use client';

import React, { useState } from 'react';
import type { PricingPlan } from '@/components/marketing/Pricing/pricing-data';
import { ExternalLink, X } from 'lucide-react';

interface PricingManagerProps {
  initialPlans: PricingPlan[];
}

export function PricingManager({ initialPlans }: PricingManagerProps) {
  const [plans, setPlans] = useState<PricingPlan[]>(initialPlans);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  function updatePlan(index: number, patch: Partial<PricingPlan>) {
    setPlans((prev) =>
      prev.map((p, idx) => (idx === index ? { ...p, ...patch } : p))
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    try {
      const res = await fetch('/api/admin/pricing', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plans }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data?.message || 'Failed to save pricing plans.');
        return;
      }
      setPlans(data.plans);
      setFeedback('Pricing plans updated and /pricing + / revalidated.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-5">
      {feedback && (
        <div className="px-4 py-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#065F46] flex items-center justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <a
          href="/pricing"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D91C8A] hover:underline"
        >
          Preview /pricing <ExternalLink className="w-4 h-4" />
        </a>
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2.5 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-sm font-semibold disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save All Plans'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {plans.map((plan, index) => (
          <div
            key={plan.id}
            className="bg-white border border-[#E3E3E8] rounded-xl p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between border-b border-[#E3E3E8] pb-3">
              <h2 className="font-bold text-[#171717]">{plan.name}</h2>
              {plan.badge && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#FDF2F8] text-[#D91C8A]">
                  {plan.badge}
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  Monthly Price
                </label>
                <input
                  type="text"
                  value={plan.priceDisplay.monthly}
                  onChange={(e) =>
                    updatePlan(index, {
                      priceDisplay: {
                        ...plan.priceDisplay,
                        monthly: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-1.5 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  Yearly Price
                </label>
                <input
                  type="text"
                  value={plan.priceDisplay.yearly}
                  onChange={(e) =>
                    updatePlan(index, {
                      priceDisplay: {
                        ...plan.priceDisplay,
                        yearly: e.target.value,
                      },
                    })
                  }
                  className="w-full px-3 py-1.5 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Description
              </label>
              <textarea
                rows={2}
                value={plan.description}
                onChange={(e) =>
                  updatePlan(index, { description: e.target.value })
                }
                className="w-full px-3 py-1.5 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  CTA Label
                </label>
                <input
                  type="text"
                  value={plan.cta.label}
                  onChange={(e) =>
                    updatePlan(index, {
                      cta: { ...plan.cta, label: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  CTA Route
                </label>
                <input
                  type="text"
                  value={plan.cta.href}
                  onChange={(e) =>
                    updatePlan(index, {
                      cta: { ...plan.cta, href: e.target.value },
                    })
                  }
                  className="w-full px-3 py-1.5 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Features (1 per line)
              </label>
              <textarea
                rows={6}
                value={plan.features.join('\n')}
                onChange={(e) =>
                  updatePlan(index, {
                    features: e.target.value
                      .split('\n')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full px-3 py-1.5 text-xs border border-[#E3E3E8] rounded-lg"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                Footer Note
              </label>
              <input
                type="text"
                value={plan.supportingNote}
                onChange={(e) =>
                  updatePlan(index, { supportingNote: e.target.value })
                }
                className="w-full px-3 py-1.5 text-sm border border-[#E3E3E8] rounded-lg"
              />
            </div>
          </div>
        ))}
      </div>
    </form>
  );
}
