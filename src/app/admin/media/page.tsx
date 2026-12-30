import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession, listCmsMedia } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';
import { MediaManager } from '@/components/admin/MediaManager';

export const dynamic = 'force-dynamic';

export default async function AdminMediaPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const media = await listCmsMedia();

  return (
    <AdminShell
      adminEmail={session.email}
      title="Media Library"
      subtitle="Upload images and tutorial videos for use across RocketScreens pages."
    >
      <MediaManager initialMedia={media} />
    </AdminShell>
  );
}
