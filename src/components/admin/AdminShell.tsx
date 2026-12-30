'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Layers,
  FileText,
  Blocks,
  Briefcase,
  CreditCard,
  Inbox,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

interface AdminShellProps {
  adminEmail: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_GROUPS = [
  {
    group: 'Pages & Structure',
    items: [
      { label: 'Overview', href: '/admin', icon: LayoutDashboard },
      { label: 'Site Pages', href: '/admin/pages', icon: Layers },
    ],
  },
  {
    group: 'Content Collections',
    items: [
      { label: 'Blog Posts', href: '/admin/blog', icon: FileText },
      { label: 'Integrations', href: '/admin/integrations', icon: Blocks },
      { label: 'Case Studies', href: '/admin/case-studies', icon: Briefcase },
      { label: 'Pricing Plans', href: '/admin/pricing', icon: CreditCard },
    ],
  },
  {
    group: 'Assets & Inbox',
    items: [
      { label: 'Assets Library', href: '/admin/media', icon: ImageIcon },
      { label: 'Leads Inbox', href: '/admin/leads', icon: Inbox },
    ],
  },
];

export function AdminShell({
  adminEmail,
  title,
  subtitle,
  actions,
  children,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
      router.push('/admin/login');
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-72px)] bg-[#FAFAFB] text-[#171717] flex">
      {/* Mobile Sidebar Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E3E3E8] flex flex-col transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="px-5 py-4 border-b border-[#E3E3E8] flex items-center justify-between">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#D91C8A] bg-[#FDF2F8] px-2 py-0.5 rounded-full">
              RocketScreens CMS
            </span>
            <p className="text-xs text-[#666673] mt-1 truncate max-w-[190px]">
              {adminEmail}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-md text-[#666673] hover:bg-[#F4F4F5]"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-5 overflow-y-auto" aria-label="CMS Navigation">
          {NAV_GROUPS.map((section) => (
            <div key={section.group}>
              <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8E8E93]">
                {section.group}
              </p>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive =
                    item.href === '/admin'
                      ? pathname === '/admin'
                      : pathname.startsWith(item.href);
                  const IconComp = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#FDF2F8] text-[#D91C8A]'
                          : 'text-[#4A4A55] hover:bg-[#F4F4F5] hover:text-[#171717]'
                      }`}
                    >
                      <IconComp className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="p-3 border-t border-[#E3E3E8] space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[#4A4A55] hover:bg-[#F4F4F5] hover:text-[#171717]"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>View Live Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[#666673] hover:bg-[#FEF2F2] hover:text-[#EF4444] disabled:opacity-50"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{loggingOut ? 'Signing out...' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white border-b border-[#E3E3E8] px-4 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#E3E3E8] text-[#171717] hover:bg-[#F4F4F5]"
              aria-label="Open CMS menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#171717]">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-[#666673] mt-0.5">{subtitle}</p>
              )}
            </div>
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1280px] w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
