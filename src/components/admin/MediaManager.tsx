'use client';

import React, { useState } from 'react';
import type { CmsMediaItem } from '@/lib/cms/types';
import { Upload, Copy, Trash2, Check, X } from 'lucide-react';

interface MediaManagerProps {
  initialMedia: CmsMediaItem[];
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MediaManager({ initialMedia }: MediaManagerProps) {
  const [items, setItems] = useState<CmsMediaItem[]>(initialMedia);
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState('');
  const [error, setError] = useState('');

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch('/api/admin/media', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.message || 'Upload failed.');
        return;
      }
      setItems((prev) => [data.item as CmsMediaItem, ...prev]);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleDelete(name: string) {
    if (!confirm(`Delete "${name}"?`)) return;
    const res = await fetch(
      `/api/admin/media?name=${encodeURIComponent(name)}`,
      { method: 'DELETE' }
    );
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.name !== name));
    }
  }

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(''), 1800);
  }

  return (
    <div className="space-y-5">
      <div className="bg-white border border-[#E3E3E8] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-semibold text-[#171717]">Upload Media Asset</h2>
          <p className="text-xs text-[#666673] mt-0.5">
            Supports PNG, JPG, WebP, SVG, GIF, and MP4 (up to 10 MB). Stored in{' '}
            <code>/public/uploads/cms/</code>.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-sm font-semibold cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
          <input
            type="file"
            accept="image/*,video/mp4"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {error && (
        <div className="px-4 py-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C] flex items-center justify-between">
          <span>{error}</span>
          <button type="button" onClick={() => setError('')}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="bg-white border border-[#E3E3E8] rounded-xl p-12 text-center text-sm text-[#666673]">
          No uploaded CMS media files yet. Upload an image or video above to get a reusable URL.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div
              key={item.name}
              className="bg-white border border-[#E3E3E8] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="h-44 bg-[#FAFAFB] border-b border-[#E3E3E8] flex items-center justify-center overflow-hidden p-2">
                {item.kind === 'video' ? (
                  <video
                    src={item.url}
                    controls
                    className="max-h-full max-w-full rounded"
                  />
                ) : (
                  <img
                    src={item.url}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain"
                  />
                )}
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-medium text-[#171717] truncate">
                      {item.name}
                    </p>
                    <span className="shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#F4F4F5] text-[#666673]">
                      {item.source === 'uploaded' ? 'Uploaded' : 'Site'}
                    </span>
                  </div>
                  <p className="text-xs text-[#666673]">
                    {formatBytes(item.sizeBytes)}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyUrl(item.url)}
                    className="p-2 rounded-lg border border-[#E3E3E8] text-[#4A4A55] hover:bg-[#F4F4F5]"
                    title="Copy URL"
                  >
                    {copiedUrl === item.url ? (
                      <Check className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                  {item.source === 'uploaded' && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item.name)}
                      className="p-2 rounded-lg border border-[#E3E3E8] text-[#666673] hover:bg-[#FEF2F2] hover:text-[#EF4444]"
                      title="Delete file"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
