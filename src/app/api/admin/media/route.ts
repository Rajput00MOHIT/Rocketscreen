import { NextRequest, NextResponse } from 'next/server';
import {
  deleteCmsMediaFile,
  listCmsMedia,
  requireAdminApiSession,
  saveCmsMediaFile,
} from '@/lib/cms';

const ALLOWED_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
  'image/svg+xml',
  'video/mp4',
]);
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const media = await listCmsMedia();
  return NextResponse.json({ media });
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const formData = await request.formData().catch(() => null);
  const file = formData?.get('file');

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ message: 'No file provided.' }, { status: 400 });
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { message: 'Unsupported file type. Upload PNG, JPG, WebP, SVG, GIF, or MP4.' },
      { status: 400 }
    );
  }

  if (file.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { message: 'File exceeds 10 MB limit.' },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const item = await saveCmsMediaFile(file.name, buffer);

  return NextResponse.json({ item });
}

export async function DELETE(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name') || '';
  if (!name) {
    return NextResponse.json({ message: 'File name is required.' }, { status: 400 });
  }

  const deleted = await deleteCmsMediaFile(name);
  if (!deleted) {
    return NextResponse.json({ message: 'File not found.' }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
