import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession, getAllCmsCaseStudies } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';
import { CaseStudiesManager } from '@/components/admin/CaseStudiesManager';

export const dynamic = 'force-dynamic';

export default async function AdminCaseStudiesPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const caseStudies = await getAllCmsCaseStudies();

  return (
    <AdminShell
      adminEmail={session.email}
      title="Case Studies"
      subtitle="Update customer stories, challenges, solutions, results, and SEO metadata."
    >
      <CaseStudiesManager initialCaseStudies={caseStudies} />
    </AdminShell>
  );
}
