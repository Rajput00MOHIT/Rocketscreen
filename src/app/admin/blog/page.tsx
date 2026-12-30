import React from 'react';
import { redirect } from 'next/navigation';
import { getAdminSession, getAllCmsBlogPosts } from '@/lib/cms';
import { AdminShell } from '@/components/admin/AdminShell';
import { BlogManager } from '@/components/admin/BlogManager';

export const dynamic = 'force-dynamic';

export default async function AdminBlogPage() {
  const session = await getAdminSession();
  if (!session) redirect('/admin/login');

  const posts = await getAllCmsBlogPosts({ includeDrafts: true });

  return (
    <AdminShell
      adminEmail={session.email}
      title="Blog Posts"
      subtitle={`Manage all ${posts.length} RocketScreens articles, drafts, and featured images.`}
    >
      <BlogManager initialPosts={posts} />
    </AdminShell>
  );
}
