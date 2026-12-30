import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import {
  getAllCmsPages,
  requireAdminApiSession,
  updateCmsPage,
} from '@/lib/cms';
import type { CmsPageSection } from '@/lib/cms/types';

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const pages = await getAllCmsPages();
  return NextResponse.json({ pages });
}

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const body = await request.json().catch(() => null);
  const slug = typeof body?.slug === 'string' ? body.slug.trim() : '';
  const sections = body?.sections as CmsPageSection[] | undefined;

  if (!slug || !Array.isArray(sections)) {
    return NextResponse.json(
      { message: 'Page slug and sections array are required.' },
      { status: 400 }
    );
  }

  const updated = await updateCmsPage(slug, sections);
  if (!updated) {
    return NextResponse.json({ message: 'Page not found.' }, { status: 404 });
  }

  revalidatePath(updated.route);
  return NextResponse.json({ page: updated });
}
