'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@rocketscreens.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.message || 'Invalid credentials.');
        setLoading(false);
        return;
      }

      router.push('/admin');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#FAFAFB] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[420px] bg-white border border-[#E3E3E8] rounded-2xl p-8 shadow-sm">
        <div className="mb-6">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#D91C8A] bg-[#FDF2F8] px-2.5 py-1 rounded-full">
            RocketScreens CMS
          </span>
          <h1 className="text-2xl font-bold text-[#171717] mt-3">
            Admin Sign In
          </h1>
          <p className="text-sm text-[#666673] mt-1">
            Manage blog posts, integrations, case studies, pricing, media, and leads.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="cms-email"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="cms-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#E3E3E8] rounded-lg focus:outline-none focus:border-[#D91C8A]"
              placeholder="admin@rocketscreens.com"
            />
          </div>

          <div>
            <label
              htmlFor="cms-password"
              className="block text-sm font-medium text-[#171717] mb-1.5"
            >
              Password
            </label>
            <input
              id="cms-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[#E3E3E8] rounded-lg focus:outline-none focus:border-[#D91C8A]"
              placeholder="Enter admin password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-lg bg-[#D91C8A] hover:bg-[#C3197C] text-white text-sm font-semibold transition-colors disabled:opacity-60"
          >
            {loading ? 'Signing in...' : 'Sign In to CMS'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#E3E3E8] text-xs text-[#666673] space-y-1.5">
          <p>
            Default local credentials: <code className="text-[#171717]">admin@rocketscreens.com</code> /{' '}
            <code className="text-[#171717]">RocketScreens@2026</code>
          </p>
          <p>
            Set <code className="text-[#171717]">CMS_ADMIN_EMAIL</code> and{' '}
            <code className="text-[#171717]">CMS_ADMIN_PASSWORD</code> in <code className="text-[#171717]">.env</code> before production.
          </p>
          <Link href="/" className="inline-block text-[#D91C8A] hover:underline pt-1">
            ← Back to RocketScreens website
          </Link>
        </div>
      </div>
    </div>
  );
}
