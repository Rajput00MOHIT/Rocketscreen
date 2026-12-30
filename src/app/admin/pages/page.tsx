import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession, getAllCmsPages } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';
import { PagesManager } from '@/components/admin/PagesManager';

export const dynamic = 'force-dynamic';

export default async function AdminPagesRoute() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const pages = await getAllCmsPages();

  return (
    <AdminShell
      adminEmail={session.email}
      title="Site Pages & Sections"
      subtitle="Clear hierarchy: select a page, then edit its sections, copy, buttons, and assets."
    >
      <PagesManager initialPages={pages} />
    </AdminShell>
  );
}
