import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession, getCmsDashboardStats } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }

  const stats = await getCmsDashboardStats();

  const cards = [
    {
      label: 'Site Pages',
      value: stats.totalPages,
      detail: 'Pages → Sections → Copy & Assets',
      href: '/admin/pages',
      cta: 'Manage Pages',
    },
    {
      label: 'Blog Posts',
      value: stats.totalBlogs,
      detail: `${stats.publishedBlogs} published · ${stats.draftBlogs} drafts`,
      href: '/admin/blog',
      cta: 'Manage Blog',
    },
    {
      label: 'Integrations',
      value: stats.totalIntegrations,
      detail: 'Dynamic /integrations/[slug] pages',
      href: '/admin/integrations',
      cta: 'Edit Integrations',
    },
    {
      label: 'Case Studies',
      value: stats.totalCaseStudies,
      detail: 'Customer story pages',
      href: '/admin/case-studies',
      cta: 'Edit Case Studies',
    },
    {
      label: 'Pricing Plans',
      value: stats.totalPricingPlans,
      detail: 'Standard, Professional, Enterprise',
      href: '/admin/pricing',
      cta: 'Edit Pricing',
    },
    {
      label: 'Assets Library',
      value: stats.totalMedia,
      detail: 'Images & videos for pages and posts',
      href: '/admin/media',
      cta: 'Manage Assets',
    },
    {
      label: 'Leads Inbox',
      value: stats.totalLeads,
      detail: `${stats.newLeads} new Contact & Demo requests`,
      href: '/admin/leads',
      cta: 'View Leads',
    },
  ];

  return (
    <AdminShell
      adminEmail={session.email}
      title="CMS Overview"
      subtitle="Simple content management for RocketScreens pages, collections, assets, and leads."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-white border border-[#E3E3E8] rounded-xl p-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#666673]">{card.label}</p>
              <p className="text-3xl font-bold text-[#171717] mt-2">
                {card.value}
              </p>
              <p className="text-xs text-[#666673] mt-1">{card.detail}</p>
            </div>
            <Link
              href={card.href}
              className="mt-5 inline-flex items-center text-sm font-semibold text-[#D91C8A] hover:underline"
            >
              {card.cta} →
            </Link>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
