import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import {
  deleteCmsBlogPost,
  getAllCmsBlogPosts,
  requireAdminApiSession,
  upsertCmsBlogPost,
} from '@/lib/cms';

export async function GET() {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const posts = await getAllCmsBlogPosts({ includeDrafts: true });
  return NextResponse.json({ posts });
}

export async function POST(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const body = await request.json().catch(() => null);
  const title = typeof body?.title === 'string' ? body.title.trim() : '';
  const slug = typeof body?.slug === 'string' ? body.slug.trim() : '';
  const category =
    typeof body?.category === 'string' && body.category.trim()
      ? body.category.trim()
      : 'Digital Signage';
  const excerpt = typeof body?.excerpt === 'string' ? body.excerpt.trim() : '';
  const content = typeof body?.content === 'string' ? body.content.trim() : '';

  if (!title || !slug || !content) {
    return NextResponse.json(
      { message: 'Title, slug, and content are required.' },
      { status: 400 }
    );
  }

  const saved = await upsertCmsBlogPost({
    id: typeof body?.id === 'string' ? body.id : undefined,
    title,
    slug,
    category,
    publishedAt:
      typeof body?.publishedAt === 'string' && body.publishedAt.trim()
        ? body.publishedAt.trim()
        : new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
    excerpt: excerpt || content.slice(0, 160),
    content,
    author: typeof body?.author === 'string' ? body.author.trim() : 'RocketScreens Team',
    readTime: typeof body?.readTime === 'string' ? body.readTime.trim() : '5 min read',
    thumbnail: typeof body?.thumbnail === 'string' ? body.thumbnail.trim() : undefined,
    featuredImage:
      typeof body?.featuredImage === 'string' ? body.featuredImage.trim() : undefined,
    metaTitle: typeof body?.metaTitle === 'string' ? body.metaTitle.trim() : undefined,
    metaDescription:
      typeof body?.metaDescription === 'string'
        ? body.metaDescription.trim()
        : undefined,
    status: body?.status === 'draft' ? 'draft' : 'published',
  });

  revalidatePath('/blog');
  revalidatePath(`/blog/${saved.slug}`);
  revalidatePath('/resources');

  return NextResponse.json({ post: saved });
}

export async function DELETE(request: NextRequest) {
  const { errorResponse } = await requireAdminApiSession();
  if (errorResponse) return errorResponse;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id') || '';
  if (!id) {
    return NextResponse.json({ message: 'Post id is required.' }, { status: 400 });
  }

  const deleted = await deleteCmsBlogPost(id);
  if (!deleted) {
    return NextResponse.json({ message: 'Post not found.' }, { status: 404 });
  }

  revalidatePath('/blog');
  revalidatePath('/resources');

  return NextResponse.json({ ok: true });
}
