import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession, getAllCmsIntegrations } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';
import { IntegrationsManager } from '@/components/admin/IntegrationsManager';

export const dynamic = 'force-dynamic';

export default async function AdminIntegrationsPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const integrations = await getAllCmsIntegrations();

  return (
    <AdminShell
      adminEmail={session.email}
      title="Integrations"
      subtitle="Edit integration hero copy, video tutorials, requirements, and use cases."
    >
      <IntegrationsManager initialIntegrations={integrations} />
    </AdminShell>
  );
}
