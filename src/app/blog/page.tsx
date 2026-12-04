import type { Metadata } from 'next';
import React from 'react';
import {
  BlogHero,
  BlogListingHeader,
  BlogGrid,
  BlogPagination,
} from '@/components/blog';
import { Footer, FixedBottomCTA } from '@/components/layout';
import { BLOG_POSTS } from '@/data/blog/blogData';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights, product updates, and smarter communication strategies from RocketScreens.',
};

export default function BlogPage() {
  return (
    <div className="flex-1 flex flex-col justify-between">
      <main className="flex-1 flex flex-col" id="main-content">
        {/* Section placeholders — visual UI will be implemented step-by-step */}
        <BlogHero />
        <BlogListingHeader />
        <BlogGrid posts={BLOG_POSTS} />
        <BlogPagination />

        {/* Global Shared Footer */}
        <Footer />
      </main>

      {/* Shared Fixed Bottom CTA Bar */}
      <FixedBottomCTA />
    </div>
  );
}
