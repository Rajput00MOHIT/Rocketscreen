'use client';

import React, { useMemo, useState } from 'react';
import type { CmsLead, CmsLeadStatus } from '@/lib/cms/types';
import { Trash2 } from 'lucide-react';

interface LeadsManagerProps {
  initialLeads: CmsLead[];
}

export function LeadsManager({ initialLeads }: LeadsManagerProps) {
  const [leads, setLeads] = useState<CmsLead[]>(initialLeads);
  const [typeFilter, setTypeFilter] = useState<'all' | 'contact' | 'demo'>('all');

  const filtered = useMemo(() => {
    if (typeFilter === 'all') return leads;
    return leads.filter((l) => l.type === typeFilter);
  }, [leads, typeFilter]);

  async function updateStatus(id: string, status: CmsLeadStatus) {
    const res = await fetch('/api/admin/leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
    }
  }

  async function deleteLead(id: string) {
    if (!confirm('Delete this lead?')) return;
    const res = await fetch(`/api/admin/leads?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setLeads((prev) => prev.filter((l) => l.id !== id));
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-white border border-[#E3E3E8] rounded-xl p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {(['all', 'demo', 'contact'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`px-3.5 py-1.5 rounded-lg text-sm font-medium capitalize ${
                typeFilter === t
                  ? 'bg-[#FDF2F8] text-[#D91C8A]'
                  : 'text-[#666673] hover:bg-[#F4F4F5]'
              }`}
            >
              {t === 'all' ? 'All Leads' : t === 'demo' ? 'Book a Demo' : 'Contact Us'}
            </button>
          ))}
        </div>
        <span className="text-xs text-[#666673]">
          {filtered.length} total submissions
        </span>
      </div>

      <div className="bg-white border border-[#E3E3E8] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAFAFB] border-b border-[#E3E3E8] text-xs uppercase text-[#666673]">
              <tr>
                <th className="px-4 py-3 font-semibold">Type</th>
                <th className="px-4 py-3 font-semibold">Contact</th>
                <th className="px-4 py-3 font-semibold">Details</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Received</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E3E8]">
              {filtered.map((lead) => (
                <tr key={lead.id} className="hover:bg-[#FAFAFB]">
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        lead.type === 'demo'
                          ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'bg-[#FDF2F8] text-[#D91C8A]'
                      }`}
                    >
                      {lead.type === 'demo' ? 'Demo' : 'Contact'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#171717]">{lead.name}</p>
                    <p className="text-xs text-[#666673]">{lead.email}</p>
                    {lead.phone && (
                      <p className="text-xs text-[#666673]">{lead.phone}</p>
                    )}
                  </td>
                  <td className="px-4 py-3 max-w-sm">
                    {lead.company && (
                      <p className="text-xs font-medium text-[#171717]">
                        Company: {lead.company}
                      </p>
                    )}
                    {lead.preferredTime && (
                      <p className="text-xs text-[#4A4A55]">
                        Preferred time: {lead.preferredTime}
                      </p>
                    )}
                    {lead.message && (
                      <p className="text-xs text-[#666673] line-clamp-2 mt-0.5">
                        {lead.message}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <select
                      value={lead.status}
                      onChange={(e) =>
                        updateStatus(lead.id, e.target.value as CmsLeadStatus)
                      }
                      className="px-2.5 py-1 text-xs border border-[#E3E3E8] rounded-md bg-white"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="archived">Archived</option>
                    </select>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#666673] whitespace-nowrap">
                    {new Date(lead.createdAt).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteLead(lead.id)}
                      className="p-1.5 rounded-md text-[#666673] hover:bg-[#FEF2F2] hover:text-[#EF4444]"
                      title="Delete lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-[#666673]">
                    No leads yet. Submissions from Contact Us and Book a Demo will appear here automatically.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
