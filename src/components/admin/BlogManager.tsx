'use client';

import React, { useMemo, useState } from 'react';
import { BLOG_CATEGORIES } from '@/data/blog/blogData';
import type { CmsBlogPost } from '@/lib/cms/types';
import { AssetPickerModal } from './AssetPickerModal';
import { RichTextEditor } from './RichTextEditor';
import { Plus, Pencil, Trash2, Search, X, ExternalLink, Image as ImageIcon } from 'lucide-react';

interface BlogManagerProps {
  initialPosts: CmsBlogPost[];
}

const EMPTY_FORM: Partial<CmsBlogPost> = {
  title: '',
  slug: '',
  category: 'Digital Signage',
  publishedAt: new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }),
  author: 'RocketScreens Team',
  readTime: '5 min read',
  excerpt: '',
  content: '',
  featuredImage: '',
  status: 'published',
};

export function BlogManager({ initialPosts }: BlogManagerProps) {
  const [posts, setPosts] = useState<CmsBlogPost[]>(initialPosts);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Partial<CmsBlogPost> | null>(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [assetPickerOpen, setAssetPickerOpen] = useState(false);

  const pageSize = 20;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesCat =
        categoryFilter === 'All' || p.category === categoryFilter;
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [posts, query, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  function handleTitleChange(val: string) {
    if (!editing) return;
    const isNew = !editing.id;
    const autoSlug = val
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    setEditing({
      ...editing,
      title: val,
      slug: isNew ? autoSlug : editing.slug,
    });
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    setFeedback('');

    try {
      const res = await fetch('/api/admin/blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data?.message || 'Failed to save post.');
        return;
      }

      const saved = data.post as CmsBlogPost;
      setPosts((prev) => {
        const idx = prev.findIndex((p) => p.id === saved.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = saved;
          return next;
        }
        return [saved, ...prev];
      });
      setEditing(null);
      setFeedback('Blog post saved and live site revalidated.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(post: CmsBlogPost) {
    if (!confirm(`Delete "${post.title}"?`)) return;
    const res = await fetch(`/api/admin/blog?id=${encodeURIComponent(post.id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
      setFeedback('Post deleted.');
    }
  }

  return (
    <div className="space-y-5">
      {feedback && (
        <div className="px-4 py-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-sm text-[#065F46] flex items-center justify-between">
          <span>{feedback}</span>
          <button type="button" onClick={() => setFeedback('')}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Toolbar */}
      <div className="bg-white border border-[#E3E3E8] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[260px]">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#8E8E93] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search posts by title or slug..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#E3E3E8] rounded-lg focus:outline-none focus:border-[#D91C8A]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg bg-white focus:outline-none focus:border-[#D91C8A]"
          >
            {BLOG_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_FORM })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          New Blog Post
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E3E3E8] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAFAFB] border-b border-[#E3E3E8] text-xs uppercase text-[#666673]">
              <tr>
                <th className="px-4 py-3 font-semibold">Title</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Published</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E3E8]">
              {paginated.map((post) => (
                <tr key={post.id} className="hover:bg-[#FAFAFB]">
                  <td className="px-4 py-3 max-w-md">
                    <p className="font-medium text-[#171717] truncate">
                      {post.title}
                    </p>
                    <p className="text-xs text-[#666673] truncate">
                      /blog/{post.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-[#4A4A55] whitespace-nowrap">
                    {post.category}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                        post.status === 'draft'
                          ? 'bg-[#FFFBEB] text-[#B45309]'
                          : 'bg-[#ECFDF5] text-[#065F46]'
                      }`}
                    >
                      {post.status === 'draft' ? 'Draft' : 'Published'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#666673] whitespace-nowrap">
                    {post.publishedAt}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <a
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-md text-[#666673] hover:bg-[#F4F4F5] hover:text-[#171717]"
                        title="View article"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setEditing({ ...post })}
                        className="p-1.5 rounded-md text-[#666673] hover:bg-[#FDF2F8] hover:text-[#D91C8A]"
                        title="Edit post"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(post)}
                        className="p-1.5 rounded-md text-[#666673] hover:bg-[#FEF2F2] hover:text-[#EF4444]"
                        title="Delete post"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#666673]">
                    No blog posts match your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-[#E3E3E8] flex items-center justify-between text-xs text-[#666673]">
          <span>
            Showing {filtered.length === 0 ? 0 : (page - 1) * pageSize + 1}–
            {Math.min(page * pageSize, filtered.length)} of {filtered.length} posts
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-2.5 py-1 rounded border border-[#E3E3E8] disabled:opacity-40"
            >
              Prev
            </button>
            <span>
              Page {page} / {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-2.5 py-1 rounded border border-[#E3E3E8] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E3E3E8] w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-[#E3E3E8] flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#171717]">
                {editing.id ? 'Edit Blog Post' : 'Create New Blog Post'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-lg text-[#666673] hover:bg-[#F4F4F5]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.title || ''}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                    Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={editing.slug || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, slug: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                    Category
                  </label>
                  <select
                    value={editing.category || 'Digital Signage'}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg bg-white"
                  >
                    {BLOG_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                    Status
                  </label>
                  <select
                    value={editing.status || 'published'}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        status: e.target.value === 'draft' ? 'draft' : 'published',
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg bg-white"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                    Publish Date
                  </label>
                  <input
                    type="text"
                    value={editing.publishedAt || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, publishedAt: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                    Author
                  </label>
                  <input
                    type="text"
                    value={editing.author || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, author: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                    Read Time
                  </label>
                  <input
                    type="text"
                    value={editing.readTime || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, readTime: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1">
                  Excerpt
                </label>
                <textarea
                  rows={2}
                  value={editing.excerpt || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, excerpt: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1.5">
                  Content *
                </label>
                <RichTextEditor
                  key={editing.id || 'new-post'}
                  value={editing.content || ''}
                  onChange={(html) => setEditing({ ...editing, content: html })}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A4A55] mb-1.5">
                  Featured Image / Banner Asset
                </label>
                <div className="flex items-center gap-3">
                  {(typeof editing.featuredImage === 'string' && editing.featuredImage) ||
                  (typeof editing.thumbnail === 'string' && editing.thumbnail) ? (
                    <img
                      src={
                        (typeof editing.featuredImage === 'string' &&
                          editing.featuredImage) ||
                        (typeof editing.thumbnail === 'string'
                          ? editing.thumbnail
                          : '')
                      }
                      alt="Selected asset preview"
                      className="w-16 h-11 rounded-lg border border-[#E3E3E8] object-cover bg-[#FAFAFB] shrink-0"
                    />
                  ) : null}
                  <input
                    type="text"
                    value={
                      typeof editing.featuredImage === 'string'
                        ? editing.featuredImage
                        : typeof editing.thumbnail === 'string'
                          ? editing.thumbnail
                          : ''
                    }
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        featuredImage: e.target.value,
                        thumbnail: e.target.value,
                      })
                    }
                    placeholder="/uploads/cms/... (optional)"
                    className="flex-1 px-3 py-2 text-sm border border-[#E3E3E8] rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => setAssetPickerOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E3E3E8] hover:border-[#D91C8A] text-xs font-semibold text-[#171717] shrink-0"
                  >
                    <ImageIcon className="w-4 h-4 text-[#D91C8A]" />
                    Choose Asset
                  </button>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#E3E3E8]">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 rounded-lg border border-[#E3E3E8] text-sm font-medium text-[#4A4A55]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-sm font-semibold disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save & Publish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AssetPickerModal
        isOpen={assetPickerOpen}
        onClose={() => setAssetPickerOpen(false)}
        acceptKind="image"
        onSelect={(url) => {
          if (editing) {
            setEditing({
              ...editing,
              featuredImage: url,
              thumbnail: url,
            });
          }
        }}
      />
    </div>
  );
}
