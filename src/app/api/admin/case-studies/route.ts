import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import {
  getAllCmsCaseStudies,
  requireAdminApiSession,
  updateCmsCaseStudy,
} from '@/lib/cms';

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const caseStudies = await getAllCmsCaseStudies();
  return NextResponse.json({ caseStudies });
}

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const body = await request.json().catch(() => null);
  const slug = typeof body?.slug === 'string' ? body.slug.trim() : '';
  if (!slug) {
    return NextResponse.json({ message: 'Slug is required.' }, { status: 400 });
  }

  const updated = await updateCmsCaseStudy(slug, {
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
    overviewParagraph:
      typeof body?.overviewParagraph === 'string'
        ? body.overviewParagraph.trim()
        : undefined,
    industry: typeof body?.industry === 'string' ? body.industry.trim() : undefined,
    companySize:
      typeof body?.companySize === 'string' ? body.companySize.trim() : undefined,
    challengeDescription:
      typeof body?.challengeDescription === 'string'
        ? body.challengeDescription.trim()
        : undefined,
    solutionDescription:
      typeof body?.solutionDescription === 'string'
        ? body.solutionDescription.trim()
        : undefined,
    resultsDescription:
      typeof body?.resultsDescription === 'string'
        ? body.resultsDescription.trim()
        : undefined,
    resultsConcludingStatement:
      typeof body?.resultsConcludingStatement === 'string'
        ? body.resultsConcludingStatement.trim()
        : undefined,
  });

  if (!updated) {
    return NextResponse.json({ message: 'Case study not found.' }, { status: 404 });
  }

  revalidatePath('/case-studies');
  revalidatePath(`/case-studies/${slug}`);

  return NextResponse.json({ caseStudy: updated });
}
