import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui';
import { BlogBannerIllustration } from '@/components/blog';
import { FreeTrialBanner } from '@/components/marketing';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { BLOG_POSTS } from '@/data/blog/blogData';
import { getCmsBlogPostBySlug } from '@/lib/cms';

interface BlogArticleRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = true;

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticleRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCmsBlogPostBySlug(slug);

  if (!post) {
    return { title: 'Article Not Found | RocketScreens' };
  }

  return {
    title: post.metaTitle || `${post.title} | RocketScreens`,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      type: 'article',
    },
  };
}

function renderArticleBlocks(content: string) {
  const trimmed = content.trim();
  if (/^<(p|h2|h3|ul|ol|blockquote|div|img)\b/i.test(trimmed)) {
    const sanitized = trimmed
      .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
      .replace(/\son\w+="[^"]*"/gi, '')
      .replace(/\son\w+='[^']*'/gi, '');

    return (
      <div
        className="[&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-[#17171c] [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:tracking-tight [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#17171c] [&_h3]:mt-6 [&_h3]:mb-2 [&_p]:text-[16px] [&_p]:leading-[1.75] [&_p]:text-[#4a4a55] [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:text-[16px] [&_ul]:leading-relaxed [&_ul]:text-[#4a4a55] [&_ul]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_ol]:text-[16px] [&_ol]:leading-relaxed [&_ol]:text-[#4a4a55] [&_ol]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-[#d91c8b] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-[#4a4a55] [&_blockquote]:my-5 [&_a]:text-[#d91c8b] [&_a]:underline [&_img]:rounded-xl [&_img]:my-6 [&_img]:max-w-full"
        dangerouslySetInnerHTML={{ __html: sanitized }}
      />
    );
  }

  const blocks = trimmed
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, index) => {
    if (block.startsWith('### ')) {
      return (
        <h3
          key={index}
          className="text-xl font-semibold text-[#17171c] mt-6 mb-2 tracking-tight"
        >
          {block.replace(/^###\s+/, '')}
        </h3>
      );
    }

    if (block.startsWith('## ')) {
      return (
        <h2
          key={index}
          className="text-2xl font-semibold text-[#17171c] mt-8 mb-3 tracking-tight"
        >
          {block.replace(/^##\s+/, '')}
        </h2>
      );
    }

    if (block.startsWith('- ')) {
      const items = block
        .split('\n')
        .map((line) => line.replace(/^-\s+/, '').trim())
        .filter(Boolean);
      return (
        <ul
          key={index}
          className="list-disc pl-6 space-y-2 text-[16px] leading-relaxed text-[#4a4a55] my-4"
        >
          {items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      );
    }

    if (/^\d+\.\s+/.test(block)) {
      const items = block
        .split('\n')
        .map((line) => line.replace(/^\d+\.\s+/, '').trim())
        .filter(Boolean);
      return (
        <ol
          key={index}
          className="list-decimal pl-6 space-y-2 text-[16px] leading-relaxed text-[#4a4a55] my-4"
        >
          {items.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ol>
      );
    }

    return (
      <p
        key={index}
        className="text-[16px] leading-[1.75] text-[#4a4a55] mb-4"
      >
        {block}
      </p>
    );
  });
}

export default async function BlogArticlePage({
  params,
}: BlogArticleRouteProps) {
  const { slug } = await params;
  const post = await getCmsBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="flex-1 flex flex-col justify-between bg-white">
      <main className="flex-1 flex flex-col" id="main-content">
        <article className="py-12 md:py-16 bg-white">
          <Container size="xl">
            <div className="max-w-3xl mx-auto">
              <nav aria-label="Breadcrumb" className="mb-6">
                <Link
                  href="/blog"
                  className="text-sm font-medium text-[#d91c8b] hover:underline"
                >
                  ← Back to Blog
                </Link>
              </nav>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6b6b76] mb-4">
                <span className="px-3 py-1 rounded-full bg-[#fdf1f7] text-[#d91c8b] font-semibold">
                  {post.category}
                </span>
                <span>{post.publishedAt}</span>
                {post.readTime && <span>• {post.readTime}</span>}
                {post.author && <span>• {post.author}</span>}
              </div>

              <h1 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#17171c] leading-[1.18] tracking-tight mb-8">
                {post.title}
              </h1>

              <div className="rounded-2xl overflow-hidden border border-[#ececf2] mb-10 aspect-[3/2]">
                <BlogBannerIllustration post={post} />
              </div>

              <div className="prose-rocketscreens">
                {post.content ? (
                  renderArticleBlocks(post.content)
                ) : (
                  <p className="text-[16px] leading-[1.75] text-[#4a4a55]">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </div>
          </Container>
        </article>

        <FreeTrialBanner />
        <Footer />
      </main>

      <FixedBottomCTA />
    </div>
  );
}
