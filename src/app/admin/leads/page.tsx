import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession, getCmsLeads } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';
import { LeadsManager } from '@/components/admin/LeadsManager';

export const dynamic = 'force-dynamic';

export default async function AdminLeadsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const leads = await getCmsLeads();

  return (
    <AdminShell
      adminEmail={session.email}
      title="Leads Inbox"
      subtitle="Incoming inquiries from /contact and /book-a-demo."
    >
      <LeadsManager initialLeads={leads} />
    </AdminShell>
  );
}
