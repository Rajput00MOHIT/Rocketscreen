import { NextRequest, NextResponse } from 'next/server';
import {
  deleteCmsLead,
  getCmsLeads,
  requireAdminApiSession,
  updateCmsLeadStatus,
  type CmsLeadStatus,
} from '@/lib/cms';

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const leads = await getCmsLeads();
  return NextResponse.json({ leads });
}

export async function PATCH(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === 'string' ? body.id : '';
  const status = body?.status as CmsLeadStatus | undefined;

  if (!id || !status || !['new', 'contacted', 'archived'].includes(status)) {
    return NextResponse.json(
      { message: 'Valid lead id and status are required.' },
      { status: 400 }
    );
  }

  const updated = await updateCmsLeadStatus(id, status);
  if (!updated) {
    return NextResponse.json({ message: 'Lead not found.' }, { status: 404 });
  }

  return NextResponse.json({ lead: updated });
}

export async function DELETE(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id') || '';
  if (!id) {
    return NextResponse.json({ message: 'Lead id is required.' }, { status: 400 });
  }

  const deleted = await deleteCmsLead(id);
  if (!deleted) {
    return NextResponse.json({ message: 'Lead not found.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
