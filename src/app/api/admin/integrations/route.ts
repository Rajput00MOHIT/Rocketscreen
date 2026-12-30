import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import {
  getAllCmsIntegrations,
  requireAdminApiSession,
  updateCmsIntegration,
} from '@/lib/cms';

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const integrations = await getAllCmsIntegrations();
  return NextResponse.json({ integrations });
}

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const body = await request.json().catch(() => null);
  const slug = typeof body?.slug === 'string' ? body.slug.trim() : '';
  if (!slug) {
    return NextResponse.json({ message: 'Slug is required.' }, { status: 400 });
  }

  const updated = await updateCmsIntegration(slug, {
    tagline: typeof body?.tagline === 'string' ? body.tagline.trim() : undefined,
    shortDescription:
      typeof body?.shortDescription === 'string'
        ? body.shortDescription.trim()
        : undefined,
    seoTitle: typeof body?.seoTitle === 'string' ? body.seoTitle.trim() : undefined,
    seoDescription:
      typeof body?.seoDescription === 'string'
        ? body.seoDescription.trim()
        : undefined,
    heroHeading:
      typeof body?.heroHeading === 'string' ? body.heroHeading.trim() : undefined,
    heroDescription:
      typeof body?.heroDescription === 'string'
        ? body.heroDescription.trim()
        : undefined,
    videoUrl: typeof body?.videoUrl === 'string' ? body.videoUrl.trim() : undefined,
    videoDuration:
      typeof body?.videoDuration === 'string' ? body.videoDuration.trim() : undefined,
    requirements: Array.isArray(body?.requirements) ? body.requirements : undefined,
    accessibility: Array.isArray(body?.accessibility) ? body.accessibility : undefined,
    useCases: Array.isArray(body?.useCases) ? body.useCases : undefined,
  });

  if (!updated) {
    return NextResponse.json({ message: 'Integration not found.' }, { status: 404 });
  }

  revalidatePath(`/integrations/${slug}`);
  revalidatePath('/integrations');

  return NextResponse.json({ integration: updated });
}
