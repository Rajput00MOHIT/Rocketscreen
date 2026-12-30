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
      title="Assets Library"
      subtitle="Upload or browse images and videos for use across RocketScreens pages and posts."
    >
      <MediaManager initialMedia={media} />
    </AdminShell>
  );
}
