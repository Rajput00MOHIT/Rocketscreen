'use client';

import React, { useEffect, useState } from 'react';
import type { CmsMediaItem } from '@/lib/cms/types';
import { Upload, X, Check, Film, Image as ImageIcon } from 'lucide-react';

interface AssetPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  acceptKind?: 'all' | 'image' | 'video';
}

export function AssetPickerModal({
  isOpen,
  onClose,
  onSelect,
  acceptKind = 'all',
}: AssetPickerModalProps) {
  const [items, setItems] = useState<CmsMediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setLoading(true);
    fetch('/api/admin/media')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.media)) {
          setItems(data.media);
        }
      })
      .catch(() => setError('Could not load assets.'))
      .finally(() => setLoading(false));
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = items.filter((item) =>
    acceptKind === 'all' ? true : item.kind === acceptKind
  );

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
      const created = data.item as CmsMediaItem;
      setItems((prev) => [created, ...prev]);
      onSelect(created.url);
      onClose();
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-[#E3E3E8] w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-[#E3E3E8] flex items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#171717]">
              Choose or Upload Asset
            </h3>
            <p className="text-xs text-[#666673]">
              Pick an existing image/video or upload a new file.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-xs font-semibold cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? 'Uploading...' : 'Upload New'}</span>
              <input
                type="file"
                accept="image/*,video/mp4"
                onChange={handleUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#666673] hover:bg-[#F4F4F5]"
              aria-label="Close asset picker"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {error && (
          <div className="mx-5 mt-3 px-3 py-2 rounded-lg bg-[#FEF2F2] text-xs text-[#B91C1C]">
            {error}
          </div>
        )}

        <div className="p-5 overflow-y-auto flex-1">
          {loading ? (
            <p className="text-sm text-[#666673] text-center py-10">
              Loading assets...
            </p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-[#666673] text-center py-10">
              No matching assets yet. Click &ldquo;Upload New&rdquo; above to add one.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filtered.map((item) => (
                <button
                  key={item.url}
                  type="button"
                  onClick={() => {
                    onSelect(item.url);
                    onClose();
                  }}
                  className="group text-left border border-[#E3E3E8] hover:border-[#D91C8A] rounded-xl overflow-hidden bg-white transition-colors"
                >
                  <div className="h-28 bg-[#FAFAFB] border-b border-[#E3E3E8] flex items-center justify-center p-2 relative">
                    {item.kind === 'video' ? (
                      <div className="flex flex-col items-center text-[#666673]">
                        <Film className="w-7 h-7 mb-1" />
                        <span className="text-[11px]">MP4 Video</span>
                      </div>
                    ) : (
                      <img
                        src={item.url}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    )}
                    <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-[#D91C8A] text-white rounded-full p-1 transition-opacity">
                      <Check className="w-3 h-3" />
                    </span>
                  </div>
                  <div className="p-2.5 flex items-center gap-1.5">
                    {item.kind === 'video' ? (
                      <Film className="w-3.5 h-3.5 text-[#666673] shrink-0" />
                    ) : (
                      <ImageIcon className="w-3.5 h-3.5 text-[#666673] shrink-0" />
                    )}
                    <span className="text-xs font-medium text-[#171717] truncate">
                      {item.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
