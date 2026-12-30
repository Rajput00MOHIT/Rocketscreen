import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession, getCmsPricingPlans } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';
import { PricingManager } from '@/components/admin/PricingManager';

export const dynamic = 'force-dynamic';

export default async function AdminPricingPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const plans = await getCmsPricingPlans();

  return (
    <AdminShell
      adminEmail={session.email}
      title="Pricing Plans"
      subtitle="Update plan prices, descriptions, feature lists, and CTAs across /pricing and Home."
    >
      <PricingManager initialPlans={plans} />
    </AdminShell>
  );
}
